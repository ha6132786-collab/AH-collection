"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid from "@/components/product/ProductGrid";

export default function WishlistPage() {
  const { wishlist, isLoading } = useWishlist();

  return (
    <div className="container-page min-h-screen py-8 md:py-12">
      <h1 className="mb-8 font-serif text-3xl font-bold text-black md:text-4xl">My wishlist</h1>

      {!isLoading && wishlist.length === 0 ? (
        <div className="py-16 text-center">
          <Heart className="mx-auto mb-4 h-12 w-12 text-neutral-400" />
          <p className="font-medium text-black">Your wishlist is empty.</p>
          <p className="mb-6 mt-2 text-sm text-neutral-500">Tap the heart on any product to save it.</p>
          <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800">
            Explore products
          </Link>
        </div>
      ) : (
        <ProductGrid products={wishlist} loading={isLoading} />
      )}
    </div>
  );
}