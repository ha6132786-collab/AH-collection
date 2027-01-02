"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import ProductForm, { emptyProduct } from "@/components/admin/ProductForm";

export default function AddProductPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [categories, setCategories] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [modal, setModal] = useState({ isOpen: false, title: "", message: "", type: "info" as "success" | "error" | "info" });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setCategories(data.data);
          setFormData((prev) => ({ ...prev, category: data.data[0].name }));
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
          images: [formData.image1, formData.image2, formData.image3].filter(Boolean),
          slug: formData.name.toLowerCase().replace(/ /g, "-"),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Product added successfully.", type: "success" });
        setTimeout(() => router.push("/admin/products"), 1500);
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not add product.", type: "error" });
      }
    } catch {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong.", type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <ProductForm title="Add product" submitLabel="Save product" formData={formData} setFormData={setFormData} categories={categories} onSubmit={handleSubmit} isSaving={isSaving} />
      <Modal isOpen={modal.isOpen} onClose={() => setModal({ ...modal, isOpen: false })} title={modal.title} message={modal.message} type={modal.type} />
    </>
  );
}