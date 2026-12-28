"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext"; // Import

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const productSlug = product.slug || product.id || (product as any)._id;
  const productId = product.id || (product as any)._id;
  const isOutOfStock = product.inStock === false;
  const inWishlist = isInWishlist(productId);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg bg-white transition-all duration-300 hover:shadow-lg border border-cream-dark">
      
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-white">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          draggable={false}
        />
        
        <Link href={`/products/${productSlug}`} className="absolute inset-0 z-10" aria-label={`View ${product.name}`} />

        {discount && (
          <span className="absolute left-3 top-3 rounded-full bg-maroon px-2.5 py-1 text-xs font-semibold text-white z-20 pointer-events-none">
            -{discount}%
          </span>
        )}

        {isOutOfStock && (
          <span className="absolute right-3 top-3 bg-white/90 backdrop-blur-sm text-maroon px-2.5 py-1 rounded-full font-bold uppercase tracking-wider text-[10px] shadow-sm z-20 pointer-events-none">
            Out of Stock
          </span>
        )}

        {/* Wishlist Button - Functional */}
        <button 
          onClick={handleWishlistToggle}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 ${isOutOfStock ? 'top-14' : 'top-3'} flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-all cursor-pointer z-20 ${
            inWishlist ? 'text-maroon opacity-100' : 'text-ink/60 opacity-0 group-hover:opacity-100 hover:text-maroon'
          }`}
        >
          <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 text-center">
        <Link href={`/products/${productSlug}`} className="mb-3 relative z-20">
          <h3 className="font-sans text-lg sm:text-xl font-bold text-maroon line-clamp-1 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-center gap-2 mb-4 relative z-20">
          <span className="text-base font-bold text-maroon">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-ink/50 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {isOutOfStock ? (
          <button disabled className="flex w-full items-center justify-center gap-2 rounded-md bg-gray-200 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 cursor-not-allowed relative z-20">
            <ShoppingBag className="h-4 w-4" />
            Out of Stock
          </button>
        ) : (
          <button 
            onClick={(e) => { e.preventDefault(); addToCart(product, 1); }}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-maroon py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-maroon-dark cursor-pointer relative z-20"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}