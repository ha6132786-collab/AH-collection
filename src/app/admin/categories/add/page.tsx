"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import CategoryForm, { emptyCategory } from "@/components/admin/CategoryForm";

export default function AddCategoryPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(emptyCategory);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...formData, isActive: formData.status === "Active" }),
      });
      const data = await res.json();
      if (data.success) router.push("/admin/categories");
      else setError(data.message || "Could not add category.");
    } catch {
      setError("Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <CategoryForm title="Add category" submitLabel="Save category" formData={formData} setFormData={setFormData} onSubmit={handleSubmit} isSaving={isSaving} />
      <Modal isOpen={error !== ""} onClose={() => setError("")} title="Failed" message={error} type="error" />
    </>
  );
}