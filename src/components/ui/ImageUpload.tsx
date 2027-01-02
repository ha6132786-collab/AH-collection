"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import Skeleton from "@/components/ui/Skeleton";

interface ImageUploadProps {
  onUpload: (url: string) => void;
  existingUrl?: string;
  label?: string;
  required?: boolean;
}

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

export default function ImageUpload({ onUpload, existingUrl = "", label = "Image", required = false }: ImageUploadProps) {
  const { token } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(existingUrl);
  const [urlInput, setUrlInput] = useState(existingUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const resetFile = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");

    if (!ALLOWED_TYPES.includes(file.type) || file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Only JPG, PNG or WEBP up to ${MAX_SIZE_MB}MB.`);
      resetFile();
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: formData });
      const data = await res.json();

      if (res.ok && data.success && data.data?.url) {
        setPreview(data.data.url);
        setUrlInput(data.data.url);
        onUpload(data.data.url);
      } else {
        setError(data.message || "Failed to upload image.");
        resetFile();
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError("Something went wrong while uploading. Please try again.");
      resetFile();
    } finally {
      setIsUploading(false);
    }
  };

  const update = (url: string) => {
    setError("");
    setPreview(url);
    setUrlInput(url);
    onUpload(url);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">
        {label} {required && <span className="text-red-600">*</span>}
      </p>

      {isUploading ? (
        <Skeleton className="h-48" />
      ) : (
        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
          {preview ? (
            <Image src={preview} alt="Preview" fill sizes="(max-width: 768px) 100vw, 400px" className="object-contain" />
          ) : (
            <span className="text-sm text-neutral-500">No image selected</span>
          )}
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <input ref={fileInputRef} type="file" accept={ALLOWED_TYPES.join(",")} onChange={handleFileChange} className="hidden" />

      <div className="flex gap-3">
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="h-12 flex-1 cursor-pointer rounded-full border border-black font-semibold disabled:opacity-60">
          {isUploading ? "Uploading..." : "Upload file"}
        </button>
        {preview && (
          <button type="button" onClick={() => { update(""); resetFile(); }} className="cursor-pointer px-3 text-sm text-red-600 underline">
            Remove
          </button>
        )}
      </div>

      <input
        type="url"
        aria-label={`${label} URL`}
        value={urlInput}
        onChange={(e) => setUrlInput(e.target.value)}
        onBlur={() => update(urlInput.trim())}
        placeholder="Or paste image URL"
        className="h-12 w-full rounded-lg border border-neutral-300 px-4 text-base outline-none focus:border-black"
      />
    </div>
  );
}