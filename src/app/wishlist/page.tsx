"use client";

import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { Heart, Loader2 } from "lucide-react";

export default function WishlistPage() {
  const { wishlist, isLoading } = useWishlist();

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-maroon animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="mx-auto w-[95%] max-w-[1800px]">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-maroon mb-4">My Wishlist</h1>
          <p className="text-ink/70">Your favorite items saved for later.</p>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-cream-dark">
            <Heart className="h-16 w-16 text-cream-dark mx-auto mb-4" />
            <p className="text-ink/60 text-lg font-medium">Your wishlist is empty.</p>
            <p className="text-ink/40 text-sm mt-2 mb-6">Start adding your favorite items to the wishlist.</p>
            <Link href="/shop" className="inline-block bg-maroon text-white px-6 py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((product) => (
              <ProductCard key={product.id || (product as any)._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}