"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import { Product } from "@/types/product";
import { ArrowLeft } from "lucide-react";

function CollectionContent() {
  const params = useParams();
  const slug = params.slug as string;
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const categoryName = slug.replace(/-/g, " ");

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/products?category=${encodeURIComponent(slug)}`, { cache: "no-store" });
        const data = await res.json();
        if (data.success) {
          setProducts(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (slug) fetchProducts();
  }, [slug]);

  return (
    <div className="container-page min-h-screen py-8 md:py-12">
      <Link href="/shop" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-black">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>
      <h1 className="mb-8 font-serif text-3xl font-bold capitalize text-black md:text-4xl">{categoryName}</h1>

      {!isLoading && products.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-neutral-500">No products found in this category.</p>
          <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800">
            Browse all products
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} loading={isLoading} />
      )}
    </div>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="container-page py-12"><ProductGrid products={[]} loading /></div>}>
      <CollectionContent />
    </Suspense>
  );
}