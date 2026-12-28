"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function AdminProductsPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info" | "confirm",
    onConfirm: undefined as (() => void) | undefined,
    showCancel: false,
  });

  const fetchProducts = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/products", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      const data = await res.json();
      if (data.success) setProducts(data.data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [token]);

  const handleDelete = (id: string) => {
    setModal({
      isOpen: true,
      title: "Delete Product?",
      message: "Are you sure you want to delete this product?",
      type: "confirm", // <-- "error" ki jagah "confirm" karein
      showCancel: true,
      onConfirm: async () => {
        setDeletingId(id);
        try {
          const res = await fetch(`/api/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
          if (res.ok) setProducts(products.filter((p) => p._id !== id));
        } catch (error) {
          console.error("Failed to delete product", error);
        } finally {
          setDeletingId(null);
        }
      },
    });
  };

  if (isLoading) return <div className="flex h-[60vh] items-center justify-center"><Loader2 className="h-8 w-8 text-maroon animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-maroon">Product Management</h2>
        <Link href="/admin/products/add" className="w-full sm:w-auto bg-maroon text-white px-4 py-2.5 rounded-md flex items-center justify-center gap-2 hover:bg-maroon-dark transition-colors font-medium text-sm cursor-pointer">
          <Plus className="h-4 w-4" /> Add New Product
        </Link>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden">
        <table className="w-full text-left text-sm text-ink/80">
          <thead className="bg-cream/50 text-maroon text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-dark">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-cream/30 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="relative w-10 h-12 rounded overflow-hidden bg-cream shrink-0">
                    <Image src={product.images?.[0] || "/placeholder.jpg"} alt={product.name} fill className="object-cover" />
                  </div>
                  <span className="font-semibold text-ink">{product.name}</span>
                </td>
                <td className="px-6 py-4">{product.category}</td>
                <td className="px-6 py-4 font-bold text-maroon">Rs {product.price?.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <Link href={`/admin/products/edit/${product._id}`} className="inline-block text-blue-600 hover:text-blue-800 p-1 cursor-pointer">
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button onClick={() => handleDelete(product._id)} disabled={deletingId === product._id} className="text-red-600 hover:text-red-800 p-1 cursor-pointer disabled:opacity-50">
                    {deletingId === product._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="block md:hidden space-y-4">
        {products.map((product) => (
          <div key={product._id} className="bg-white rounded-xl border border-cream-dark p-4 shadow-sm flex gap-4">
            <div className="relative w-20 h-24 rounded-md overflow-hidden bg-cream shrink-0">
              <Image src={product.images?.[0] || "/placeholder.jpg"} alt={product.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-ink text-sm line-clamp-2">{product.name}</h3>
              <p className="text-xs text-ink/60 mt-0.5">{product.category}</p>
              <p className="font-bold text-maroon text-sm mt-1">Rs {product.price?.toLocaleString()}</p>
              <div className="flex items-center justify-between mt-3">
                <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                <div className="flex items-center gap-3">
                  <Link href={`/admin/products/edit/${product._id}`} className="text-blue-600 p-1 cursor-pointer"><Edit className="h-4 w-4" /></Link>
                  <button onClick={() => handleDelete(product._id)} className="text-red-600 p-1 cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal.isOpen} onClose={() => setModal({ ...modal, isOpen: false })} title={modal.title} message={modal.message} type={modal.type} onConfirm={modal.onConfirm} showCancel={modal.showCancel} />
    </div>
  );
}