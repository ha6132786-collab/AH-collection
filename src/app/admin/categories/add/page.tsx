"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Dropdown from "@/components/ui/Dropdown";

export default function AddCategoryPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Category added successfully.", type: "success" });
        setTimeout(() => router.push("/admin/categories"), 1500);
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not add category.", type: "error" });
      }
    } catch (error) {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const statusOptions = [
    { value: "Active", label: "Active" },
    { value: "Draft", label: "Draft (Hidden)" },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/categories" className="text-ink/50 hover:text-maroon transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-maroon">Add New Category</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-cream-dark space-y-5">
        
        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Category Name</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="e.g. 2PC Unstitched Lawn" />
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Description</label>
          <textarea required name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none resize-none" placeholder="Short description..."></textarea>
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Image URL</label>
          <input required type="url" name="image" value={formData.image} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="https://..." />
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Status</label>
          <Dropdown
            options={statusOptions}
            value={formData.status}
            onChange={(val) => setFormData({ ...formData, status: val })}
          />
        </div>

        <div className="pt-4 border-t border-cream-dark flex justify-end">
          <button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-maroon text-white px-8 py-3 rounded-md hover:bg-maroon-dark transition-colors font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-sm">
            {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <><Save className="h-5 w-5" /> Save Category</>}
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