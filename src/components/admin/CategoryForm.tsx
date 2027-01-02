"use client";

import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import Dropdown from "@/components/ui/Dropdown";
import { Field, buttonClass } from "@/components/account/AuthUI";

export const emptyCategory = { name: "", description: "", image: "", status: "Active" };

interface Props {
  title: string;
  formData: typeof emptyCategory;
  setFormData: Dispatch<SetStateAction<typeof emptyCategory>>;
  onSubmit: (e: React.FormEvent) => void;
  isSaving: boolean;
  submitLabel: string;
}

export default function CategoryForm({ title, formData, setFormData, onSubmit, isSaving, submitLabel }: Props) {
  const set = (key: keyof typeof emptyCategory, value: string) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      <Link href="/admin/categories" className="text-sm underline">Back to categories</Link>
      <h1 className="font-serif text-3xl font-bold uppercase">{title}</h1>

      <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
        <Field label="Category name" required value={formData.name} onChange={(e) => set("name", e.target.value)} />
        <Field label="Description" required value={formData.description} onChange={(e) => set("description", e.target.value)} />
        <Field label="Image URL" required type="url" placeholder="https://..." value={formData.image} onChange={(e) => set("image", e.target.value)} />
        <div>
          <p className="mb-1.5 text-sm font-medium">Status</p>
          <Dropdown
            options={[{ value: "Active", label: "Active" }, { value: "Draft", label: "Draft" }]}
            value={formData.status}
            onChange={(val) => set("status", val)}
          />
        </div>
        <button type="submit" disabled={isSaving} className={buttonClass}>
          {isSaving ? "Saving..." : submitLabel}
        </button>
      </form>
    </div>
  );
}