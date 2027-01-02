"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";
import CategoryForm, { emptyCategory } from "@/components/admin/CategoryForm";

export default function EditCategoryPage() {
  const router = useRouter();
  const categoryId = useParams().id as string;
  const { token } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(emptyCategory);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`/api/categories/${categoryId}`);
        const data = await res.json();
        if (data.success) {
          const c = data.data;
          setFormData({
            name: c.name,
            description: c.description || "",
            image: c.image || "",
            status: c.isActive === false ? "Draft" : "Active",
          });
        }
      } catch (err) {
        console.error("Failed to fetch category", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategory();
  }, [categoryId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/categories/${categoryId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...formData, isActive: formData.status === "Active" }),
      });
      const data = await res.json();
      if (data.success) router.push("/admin/categories");
      else setError(data.message || "Could not update category.");
    } catch {
      setError("Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <Skeleton className="mx-auto h-96 max-w-3xl" />;

  return (
    <>
      <CategoryForm title="Edit category" submitLabel="Update category" formData={formData} setFormData={setFormData} onSubmit={handleSubmit} isSaving={isSaving} />
      <Modal isOpen={error !== ""} onClose={() => setError("")} title="Failed" message={error} type="error" />
    </>
  );
}