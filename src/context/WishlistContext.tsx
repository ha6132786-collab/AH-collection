"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types/product";
import { useRouter, usePathname } from "next/navigation";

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
  const pathname = usePathname();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  // Har page change par token check karein
  useEffect(() => {
    const stored = localStorage.getItem("customerToken");
    setToken(stored);
    if (!stored) {
      setWishlist([]);
      setIsLoading(false);
    }
  }, [pathname]);

  // Token badalne par wishlist fetch karein
  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    const fetchWishlist = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/wishlist", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success && !cancelled) {
          setWishlist(data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch wishlist", error);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchWishlist();
    return () => {
      cancelled = true;
      setWishlist([]);
    };
  }, [token]);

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

  const isInWishlist = (productId: string) =>
    wishlist.some((p) => ((p as any)._id || p.id) === productId);

  return (
    <WishlistContext.Provider
      value={{ wishlist, isLoading, addToWishlist, removeFromWishlist, isInWishlist, wishlistCount: wishlist.length }}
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