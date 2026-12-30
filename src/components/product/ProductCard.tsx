"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [imageFailed, setImageFailed] = useState(false);

  const productSlug = product.slug || product.id || (product as any)._id;
  const productId = product.id || (product as any)._id;
  const isOutOfStock = product.inStock === false;
  const inWishlist = isInWishlist(productId);
  const image = product.images?.[0];

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
        {image && !imageFailed ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            onError={() => setImageFailed(true)}
            className="select-none object-cover object-center transition-transform duration-500 group-hover:scale-105"
            draggable={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black p-4 text-center">
            <span className="font-serif text-lg font-bold text-white sm:text-2xl">{product.name}</span>
          </div>
        )}

        <Link href={`/products/${productSlug}`} className="absolute inset-0 z-10" aria-label={`View ${product.name}`} />

        <div className="pointer-events-none absolute left-2 top-2 z-20 flex flex-col items-start gap-1">
          {isOutOfStock ? (
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black">Sold out</span>
          ) : discount ? (
            <span className="rounded-full bg-black px-2.5 py-1 text-xs font-semibold text-white">-{discount}%</span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleWishlistToggle}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-110"
        >
          <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <Link href={`/products/${productSlug}`}>
          <h3 className="line-clamp-1 text-sm font-medium text-black sm:text-base">{product.name}</h3>
        </Link>
        <div className="mb-3 mt-1 flex flex-wrap items-center gap-x-2">
          <span className="text-sm font-bold text-black sm:text-base">{formatPrice(product.price)}</span>
          {product.compareAtPrice ? (
            <span className="text-xs text-neutral-500 line-through sm:text-sm">{formatPrice(product.compareAtPrice)}</span>
          ) : null}
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={(e) => { e.preventDefault(); addToCart(product, 1); }}
          className="mt-auto flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-black text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
        >
          <ShoppingBag className="h-4 w-4" />
          {isOutOfStock ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}