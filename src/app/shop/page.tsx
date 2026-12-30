"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import { Product } from "@/types/product";
import { SearchX } from "lucide-react";

function ShopContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const url = searchQuery
          ? `/api/products?search=${encodeURIComponent(searchQuery)}`
          : "/api/products";
        const res = await fetch(url, { cache: "no-store" });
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
    fetchProducts();
  }, [searchQuery]);

  return (
    <div className="container-page min-h-screen py-8 md:py-12">
      <h1 className="font-serif text-3xl font-bold text-black md:text-4xl">
        {searchQuery ? `Search results for “${searchQuery}”` : "Shop collection"}
      </h1>
      <p className="mb-8 mt-2 text-sm text-neutral-500">
        {isLoading ? "\u00a0" : `${products.length} products`}
      </p>

      {!isLoading && products.length === 0 ? (
        <div className="py-16 text-center">
          <SearchX className="mx-auto mb-4 h-12 w-12 text-neutral-400" />
          <p className="font-medium text-black">No products found.</p>
          {searchQuery && <p className="mt-2 text-sm text-neutral-500">Try searching with different keywords.</p>}
        </div>
      ) : (
        <ProductGrid products={products} loading={isLoading} />
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-page py-12"><ProductGrid products={[]} loading /></div>}>
      <ShopContent />
    </Suspense>
  );
}