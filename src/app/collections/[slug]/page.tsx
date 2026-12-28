"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/types/product";
import { Loader2, ArrowLeft } from "lucide-react";

function CollectionContent() {
  const params = useParams();
  const slug = params.slug as string;
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // URL slug ko readable category name mein convert karein (capitalize)
  const categoryName = slug.replace(/-/g, " ");

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        // Backend ko category slug bhejein
        const res = await fetch(`/api/products?category=${encodeURIComponent(slug)}`, {
          cache: "no-store",
        });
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
        
        {/* Back Button */}
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 text-sm font-medium text-maroon hover:underline mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-maroon mb-4 capitalize">
            {categoryName}
          </h1>
          <p className="text-ink/70 max-w-2xl mx-auto">
            Browse our premium collection of {categoryName}.
          </p>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-cream-dark">
            <p className="text-ink/60 text-lg">No products found in this category.</p>
            <Link href="/shop" className="mt-4 inline-block bg-maroon text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-maroon-dark transition-colors">
              Browse All Products
            </Link>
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

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="text-center py-20"><Loader2 className="h-8 w-8 text-maroon animate-spin mx-auto" /></div>}>
      <CollectionContent />
    </Suspense>
  );
}