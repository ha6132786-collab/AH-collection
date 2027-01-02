"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";
import ProductForm, { emptyProduct } from "@/components/admin/ProductForm";

export default function EditProductPage() {
  const router = useRouter();
  const productId = useParams().id as string;
  const { token } = useAuth();
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [modal, setModal] = useState({ isOpen: false, title: "", message: "", type: "info" as "success" | "error" | "info" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await fetch("/api/categories");
        const catData = await catRes.json();
        if (catData.success) setCategories(catData.data);

        const prodRes = await fetch(`/api/products/${productId}`);
        const prodData = await prodRes.json();
        if (prodData.success) {
          const p = prodData.data;
          setFormData({
            name: p.name,
            category: p.category,
            price: p.price.toString(),
            compareAtPrice: p.compareAtPrice ? p.compareAtPrice.toString() : "",
            description: p.description,
            fabric: p.fabric || "",
            work: p.work || "",
            image1: p.images[0] || "",
            image2: p.images[1] || "",
            image3: p.images[2] || "",
            inStock: p.inStock,
          });
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
          images: [formData.image1, formData.image2, formData.image3].filter(Boolean),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Product updated successfully.", type: "success" });
        setTimeout(() => router.push("/admin/products"), 1500);
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not update product.", type: "error" });
      }
    } catch {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong.", type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <Skeleton className="mx-auto h-96 max-w-3xl" />;

  return (
    <>
      <ProductForm title="Edit product" submitLabel="Update product" formData={formData} setFormData={setFormData} categories={categories} onSubmit={handleSubmit} isSaving={isSaving} />
      <Modal isOpen={modal.isOpen} onClose={() => setModal({ ...modal, isOpen: false })} title={modal.title} message={modal.message} type={modal.type} />
    </>
  );
}