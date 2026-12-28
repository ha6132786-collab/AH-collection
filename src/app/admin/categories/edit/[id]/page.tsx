"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params.id as string;
  const { token } = useAuth();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    status: "Active",
  });

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`/api/categories/${categoryId}`);
        const data = await res.json();
        if (data.success) {
          const c = data.data;
          setFormData({
            name: c.name,
            description: c.description,
            image: c.image,
            status: c.status,
          });
        }
      } catch (error) {
        console.error("Failed to fetch category", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategory();
  }, [categoryId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const res = await fetch(`/api/categories/${categoryId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Category updated successfully.", type: "success" });
        setTimeout(() => router.push("/admin/categories"), 1500);
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not update category.", type: "error" });
      }
    } catch (error) {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong.", type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-maroon animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/categories" className="text-ink/50 hover:text-maroon transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-maroon">Edit Category</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-cream-dark space-y-5">
        
        <div>
          <label className="block text-xs font-semibold text-ink/70 uppercase tracking-wider mb-1.5">Category Name</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink/70 uppercase tracking-wider mb-1.5">Description</label>
          <textarea required name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none resize-none"></textarea>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink/70 uppercase tracking-wider mb-1.5">Image URL</label>
          <input required type="url" name="image" value={formData.image} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink/70 uppercase tracking-wider mb-1.5">Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none bg-white">
            <option value="Active">Active</option>
            <option value="Draft">Draft (Hidden)</option>
          </select>
        </div>

        <div className="pt-4 border-t border-cream-dark flex justify-end">
          <button type="submit" disabled={isSaving} className="w-full sm:w-auto bg-maroon text-white px-8 py-3 rounded-md hover:bg-maroon-dark transition-colors font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-sm">
            {isSaving ? <><Loader2 className="h-4 w-4 animate-spin" /> Updating...</> : <><Save className="h-5 w-5" /> Update Category</>}
          </button>
        </div>
      </form>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
}