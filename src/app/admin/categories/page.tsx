"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";

export default function AdminCategoriesPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      if (!token) return;
      try {
        const res = await fetch("/api/categories", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success) setCategories(data.data);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, [token]);

  const deleteCategory = async (id: string) => {
    setError("");
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) setCategories((prev) => prev.filter((c) => c._id !== id));
      else setError("Could not delete category.");
    } catch {
      setError("Could not delete category.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-3xl font-bold uppercase">Categories</h1>
        <Link href="/admin/categories/add" className="flex h-12 items-center justify-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800">
          Add category
        </Link>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {isLoading ? (
        <Skeleton className="h-48" />
      ) : categories.length === 0 ? (
        <p className="py-16 text-center text-neutral-500">No categories found.</p>
      ) : (
        <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
          {categories.map((cat) => (
            <div key={cat._id} className="flex items-center gap-4 p-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-black">
                {cat.image && <Image src={cat.image} alt={cat.name} fill sizes="64px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{cat.name}</p>
                <p className="line-clamp-1 text-sm text-neutral-500">{cat.description}</p>
                <p className="text-xs font-semibold">{cat.isActive === false ? "Draft" : "Active"}</p>
              </div>
              <div className="flex flex-col items-end text-sm sm:flex-row sm:gap-5">
                <Link href={`/admin/categories/edit/${cat._id}`} className="py-2 underline">Edit</Link>
                <button onClick={() => setPendingId(cat._id)} className="cursor-pointer py-2 text-red-600 underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={pendingId !== null}
        onClose={() => setPendingId(null)}
        title="Delete category?"
        message="This action cannot be undone."
        type="error"
        showCancel
        confirmText="Delete"
        onConfirm={() => pendingId && deleteCategory(pendingId)}
      />
    </div>
  );
}