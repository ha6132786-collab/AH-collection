"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function AdminCategoriesPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
    onConfirm: undefined as (() => void) | undefined,
    showCancel: false,
  });

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = (id: string) => {
    setModal({
      isOpen: true,
      title: "Delete Category?",
      message: "Are you sure you want to delete this category? This action cannot be undone.",
      type: "error",
      showCancel: true,
      onConfirm: async () => {
        setDeletingId(id);
        try {
          const res = await fetch(`/api/categories/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            setCategories(categories.filter((c) => c._id !== id));
          } else {
            const data = await res.json();
            setModal({
              isOpen: true,
              title: "Failed",
              message: data.message || "Could not delete category",
              type: "error",
              showCancel: false,
              onConfirm: undefined,
            });
          }
        } catch (error) {
          console.error("Failed to delete category", error);
        } finally {
          setDeletingId(null);
        }
      },
    });
  };

  // Helper function to get status display
  const getStatusDisplay = (cat: any) => {
    // Check different possible status fields
    const status = cat.status || cat.isActive || cat.categoryStatus;
    
    if (status === false || status === "Draft" || status === "draft" || status === "hidden") {
      return { label: "Draft", color: "bg-gray-100 text-gray-700" };
    }
    // Default to Active
    return { label: "Active", color: "bg-green-100 text-green-700" };
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-maroon animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-maroon">Category Management</h2>
        <Link 
          href="/admin/categories/add" 
          className="w-full sm:w-auto bg-maroon text-white px-4 py-2.5 rounded-md flex items-center justify-center gap-2 hover:bg-maroon-dark transition-colors font-medium text-sm cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add New Category
        </Link>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden">
        <table className="w-full text-left text-sm text-ink/80">
          <thead className="bg-cream/50 text-maroon text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-dark">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-ink/50">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((cat) => {
                const statusInfo = getStatusDisplay(cat);
                return (
                  <tr key={cat._id} className="hover:bg-cream/30 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-md overflow-hidden bg-cream shrink-0">
                        <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                      </div>
                      <span className="font-semibold text-ink">{cat.name}</span>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate">{cat.description}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link 
                        href={`/admin/categories/edit/${cat._id}`} 
                        className="inline-block text-blue-600 hover:text-blue-800 p-1 cursor-pointer"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(cat._id)} 
                        disabled={deletingId === cat._id}
                        className="text-red-600 hover:text-red-800 p-1 cursor-pointer disabled:opacity-50"
                      >
                        {deletingId === cat._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="block md:hidden space-y-4">
        {categories.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl border border-cream-dark">
            <p className="text-ink/50">No categories found.</p>
          </div>
        ) : (
          categories.map((cat) => {
            const statusInfo = getStatusDisplay(cat);
            return (
              <div key={cat._id} className="bg-white rounded-xl border border-cream-dark p-4 shadow-sm flex gap-4">
                <div className="relative w-16 h-16 rounded-md overflow-hidden bg-cream shrink-0">
                  <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-ink text-sm">{cat.name}</h3>
                  <p className="text-xs text-ink/60 mt-1 line-clamp-2">{cat.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <Link 
                        href={`/admin/categories/edit/${cat._id}`} 
                        className="text-blue-600 p-1 cursor-pointer"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(cat._id)} 
                        className="text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onConfirm={modal.onConfirm}
        showCancel={modal.showCancel}
      />
    </div>
  );
}