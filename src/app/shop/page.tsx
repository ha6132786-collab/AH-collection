"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/types/product";
import { Loader2, SearchX } from "lucide-react";

function ShopContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        // Agar search query hai, toh backend ko bhejein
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

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-maroon animate-spin" />
          <p className="text-maroon font-medium">Loading Products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="mx-auto w-[95%] max-w-[1800px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-maroon mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Shop Collection"}
          </h1>
          <p className="text-ink/70 max-w-2xl mx-auto">
            {searchQuery 
              ? `Found ${products.length} products matching your search.` 
              : "Browse our premium collection of ladies wear."}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-cream-dark">
            <SearchX className="h-16 w-16 text-cream-dark mx-auto mb-4" />
            <p className="text-ink/60 text-lg font-medium">No products found.</p>
            {searchQuery && (
              <p className="text-ink/40 text-sm mt-2">Try searching with different keywords.</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="text-center py-20"><Loader2 className="h-8 w-8 text-maroon animate-spin mx-auto" /></div>}>
      <ShopContent />
    </Suspense>
  );
}