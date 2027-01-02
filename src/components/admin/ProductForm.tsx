"use client";

import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import Dropdown from "@/components/ui/Dropdown";
import ImageUpload from "@/components/ui/ImageUpload";
import { Field, buttonClass } from "@/components/account/AuthUI";

export const emptyProduct = {
  name: "", category: "", price: "", compareAtPrice: "", description: "",
  fabric: "", work: "", image1: "", image2: "", image3: "", inStock: true,
};

export type ProductData = typeof emptyProduct;

interface Props {
  title: string;
  formData: ProductData;
  setFormData: Dispatch<SetStateAction<ProductData>>;
  categories: any[];
  onSubmit: (e: React.FormEvent) => void;
  isSaving: boolean;
  submitLabel: string;
}

const images = [
  ["image1", "Main image"],
  ["image2", "Gallery image 1 (optional)"],
  ["image3", "Gallery image 2 (optional)"],
] as const;

export default function ProductForm({ title, formData, setFormData, categories, onSubmit, isSaving, submitLabel }: Props) {
  const set = (key: keyof ProductData, value: string | boolean) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      <Link href="/admin/products" className="text-sm underline">Back to products</Link>
      <h1 className="font-serif text-3xl font-bold uppercase">{title}</h1>

      <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
        <Field label="Product name" required value={formData.name} onChange={(e) => set("name", e.target.value)} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <p className="mb-1.5 text-sm font-medium">Category</p>
            <Dropdown
              options={categories.map((c) => ({ value: c.name, label: c.name }))}
              value={formData.category}
              onChange={(val) => set("category", val)}
              placeholder="Select category"
            />
          </div>
          <Field label="Price (Rs)" required type="number" value={formData.price} onChange={(e) => set("price", e.target.value)} />
          <Field label="Original price (optional)" type="number" value={formData.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} />
        </div>

        <label className="block text-sm font-medium">
          Description
          <textarea
            required
            rows={4}
            value={formData.description}
            onChange={(e) => set("description", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-neutral-300 p-4 text-base font-normal outline-none focus:border-black"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Fabric" value={formData.fabric} onChange={(e) => set("fabric", e.target.value)} />
          <Field label="Work" value={formData.work} onChange={(e) => set("work", e.target.value)} />
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
          <input type="checkbox" checked={formData.inStock} onChange={(e) => set("inStock", e.target.checked)} className="h-5 w-5 accent-black" />
          Product is in stock
        </label>

        <div className="space-y-5 border-t border-neutral-200 pt-5">
          {images.map(([key, label]) => (
            <ImageUpload key={key} label={label} required={key === "image1"} existingUrl={formData[key]} onUpload={(url) => set(key, url)} />
          ))}
        </div>

        <button type="submit" disabled={isSaving} className={buttonClass}>
          {isSaving ? "Saving..." : submitLabel}
        </button>
      </form>
    </div>
  );
}