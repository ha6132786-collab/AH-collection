"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types/product";
import { useRouter } from "next/navigation";

interface WishlistContextType {
  wishlist: Product[];
  isLoading: boolean;
  addToWishlist: (product: Product) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = localStorage.getItem("customerToken");
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/wishlist", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success) {
          setWishlist(data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch wishlist", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const addToWishlist = async (product: Product) => {
    const token = localStorage.getItem("customerToken");
    if (!token) {
      router.push("/account/login");
      return;
    }

    const productId = (product as any)._id || product.id;
    
    setWishlist((prev) => [...prev, product]);

    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      if (!res.ok) {
        setWishlist((prev) => prev.filter((p) => ((p as any)._id || p.id) !== productId));
      }
    } catch (error) {
      console.error("Failed to add to wishlist", error);
      setWishlist((prev) => prev.filter((p) => ((p as any)._id || p.id) !== productId));
    }
  };

  const removeFromWishlist = async (productId: string) => {
    const token = localStorage.getItem("customerToken");
    if (!token) return;

    const previousWishlist = wishlist;
    setWishlist((prev) => prev.filter((p) => ((p as any)._id || p.id) !== productId));

    try {
      const res = await fetch(`/api/wishlist/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        setWishlist(previousWishlist);
      }
    } catch (error) {
      console.error("Failed to remove from wishlist", error);
      setWishlist(previousWishlist);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => ((p as any)._id || p.id) === productId);
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isLoading,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}