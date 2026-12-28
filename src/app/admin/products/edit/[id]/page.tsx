"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Dropdown from "@/components/ui/Dropdown";
import ImageUpload from "@/components/ui/ImageUpload";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const { token } = useAuth();

  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    compareAtPrice: "",
    description: "",
    fabric: "",
    work: "",
    image1: "",
    image2: "",
    image3: "",
    inStock: true,
  });

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
          images: [formData.image1, formData.image2, formData.image3].filter(img => img !== ""),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Product updated successfully.", type: "success" });
        setTimeout(() => router.push("/admin/products"), 1500);
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not update product.", type: "error" });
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

  const categoryOptions = categories.map((cat) => ({
    value: cat.name,
    label: cat.name,
  }));

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/products" className="text-ink/50 hover:text-maroon transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-maroon">Edit Product</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-cream-dark space-y-5">
        
        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Product Name</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Category</label>
            <Dropdown
              options={categoryOptions}
              value={formData.category}
              onChange={(val) => setFormData({ ...formData, category: val })}
              placeholder="Select Category"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Price (Rs)</label>
            <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Sale Price (Optional)</label>
            <input type="number" name="compareAtPrice" value={formData.compareAtPrice} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Description</label>
          <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none resize-none"></textarea>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Fabric</label>
            <input type="text" name="fabric" value={formData.fabric} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink/70 uppercase tracking-wider mb-2">Work</label>
            <input type="text" name="work" value={formData.work} onChange={handleChange} className="w-full border border-cream-dark rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
          </div>
        </div>

        <div className="bg-cream/50 p-4 rounded-md border border-cream-dark">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={formData.inStock} onChange={(e) => setFormData({...formData, inStock: e.target.checked})} className="w-5 h-5 accent-maroon cursor-pointer" />
            <span className="font-semibold text-ink text-sm">Product is In Stock</span>
          </label>
        </div>

        {/* Updated Image Section */}
        <div className="space-y-5 border-t border-cream-dark pt-5">
          <h3 className="font-semibold text-ink text-sm">Product Images</h3>
          
          <ImageUpload
            label="Main Image"
            required
            existingUrl={formData.image1}
            onUpload={(url) => setFormData((prev) => ({ ...prev, image1: url }))}
          />
          
          <ImageUpload
            label="Gallery Image 1 (Optional)"
            existingUrl={formData.image2}
            onUpload={(url) => setFormData((prev) => ({ ...prev, image2: url }))}
          />
          
          <ImageUpload
            label="Gallery Image 2 (Optional)"
            existingUrl={formData.image3}
            onUpload={(url) => setFormData((prev) => ({ ...prev, image3: url }))}
          />
        </div>

        <div className="pt-4 border-t border-cream-dark flex justify-end">
          <button type="submit" disabled={isSaving} className="w-full sm:w-auto bg-maroon text-white px-8 py-3 rounded-md hover:bg-maroon-dark transition-colors font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-sm">
            {isSaving ? <><Loader2 className="h-4 w-4 animate-spin" /> Updating...</> : <><Save className="h-5 w-5" /> Update Product</>}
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