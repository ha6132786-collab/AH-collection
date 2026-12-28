"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, Link as LinkIcon, X, Loader2, ImageIcon } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface ImageUploadProps {
  onUpload: (url: string) => void; // Jab image upload ho ya URL paste ho
  existingUrl?: string; // Edit form ke liye
  label?: string;
  required?: boolean;
}

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

export default function ImageUpload({
  onUpload,
  existingUrl = "",
  label = "Image",
  required = false,
}: ImageUploadProps) {
  const { token } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string>(existingUrl);
  const [urlInput, setUrlInput] = useState<string>(existingUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");

    // Frontend Validation: Type
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP files are allowed.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    // Frontend Validation: Size
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File size must be less than ${MAX_SIZE_MB}MB.`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    // Local preview for instant feedback
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success && data.data?.url) {
        const uploadedUrl = data.data.url;
        setPreview(uploadedUrl);
        setUrlInput(uploadedUrl);
        onUpload(uploadedUrl);
      } else {
        setError(data.message || "Failed to upload image.");
        setPreview(existingUrl);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError("Something went wrong while uploading. Please try again.");
      setPreview(existingUrl);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } finally {
      setIsUploading(false);
    }
  };

  const handleUrlBlur = () => {
    setError("");
    const trimmed = urlInput.trim();
    setPreview(trimmed);
    onUpload(trimmed);
  };

  const handleRemove = () => {
    setPreview("");
    setUrlInput("");
    setError("");
    onUpload("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Preview Box */}
      <div className="relative w-full h-48 bg-cream/50 rounded-lg border border-cream-dark overflow-hidden flex items-center justify-center">
        {isUploading ? (
          <div className="flex flex-col items-center gap-2 text-maroon">
            <Loader2 className="h-7 w-7 animate-spin" />
            <span className="text-xs font-medium">Uploading...</span>
          </div>
        ) : preview ? (
          <>
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 bg-white/90 hover:bg-white text-red-600 rounded-full p-1.5 shadow-md transition-colors cursor-pointer"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1 text-ink/40">
            <ImageIcon className="h-8 w-8" />
            <span className="text-xs">No image selected</span>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

      {/* Upload Button + Manual URL Input */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* File Upload */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
            disabled={isUploading}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full flex items-center justify-center gap-2 bg-maroon/10 hover:bg-maroon/20 text-maroon border border-maroon/30 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            {isUploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {isUploading ? "Uploading..." : "Upload File"}
          </button>
        </div>

        {/* Manual URL */}
        <div className="relative">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/40" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onBlur={handleUrlBlur}
            placeholder="Or paste image URL..."
            className="w-full border border-cream-dark rounded-md pl-9 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none"
          />
        </div>
      </div>

      <p className="text-[11px] text-ink/50">
        Allowed: JPG, PNG, WEBP • Max {MAX_SIZE_MB}MB
      </p>
    </div>
  );
}