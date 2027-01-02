"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";

export default function AdminProductsPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      if (!token) return;
      try {
        const res = await fetch("/api/products", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
        const data = await res.json();
        if (data.success) setProducts(data.data);
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [token]);

  const deleteProduct = async (id: string) => {
    setDeletingId(id);
    setError("");
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) setProducts((prev) => prev.filter((p) => p._id !== id));
      else setError("Could not delete product.");
    } catch {
      setError("Could not delete product.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-3xl font-bold uppercase">Products</h1>
        <Link href="/admin/products/add" className="flex h-12 items-center justify-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800">
          Add product
        </Link>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      ) : products.length === 0 ? (
        <p className="py-16 text-center text-neutral-500">No products yet.</p>
      ) : (
        <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
          {products.map((p) => (
            <div key={p._id} className="flex gap-4 p-4">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-black">
                {p.images?.[0] && <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-semibold">{p.name}</p>
                <p className="text-sm text-neutral-500">{p.category}</p>
                <p className="font-bold">Rs {p.price?.toLocaleString()}</p>
                <p className={`text-sm ${p.inStock ? "text-neutral-600" : "text-red-600"}`}>
                  {p.inStock ? "In stock" : "Out of stock"}
                </p>
              </div>
              <div className="flex flex-col items-end justify-center gap-1 text-sm sm:flex-row sm:items-center sm:gap-5">
                <Link href={`/admin/products/edit/${p._id}`} className="py-2 underline">Edit</Link>
                <button onClick={() => setPendingId(p._id)} disabled={deletingId === p._id} className="cursor-pointer py-2 text-red-600 underline disabled:opacity-50">
                  {deletingId === p._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={pendingId !== null}
        onClose={() => setPendingId(null)}
        title="Delete product?"
        message="Are you sure you want to delete this product?"
        type="error"
        showCancel
        confirmText="Delete"
        onConfirm={() => pendingId && deleteProduct(pendingId)}
      />
    </div>
  );
}