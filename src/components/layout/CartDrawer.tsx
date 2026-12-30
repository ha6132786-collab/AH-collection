"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

const qtyButton =
  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-neutral-100";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="absolute inset-0 animate-fade cursor-pointer bg-black/60"
        onClick={() => setIsCartOpen(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative flex h-dvh w-full max-w-md animate-drawer flex-col bg-white text-black shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 sm:px-6">
          <h2 className="font-serif text-xl font-bold">Your Cart</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-14 w-14 text-neutral-300" strokeWidth={1.25} />
              <p className="text-neutral-600">Your cart is empty</p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 h-12 cursor-pointer rounded-full bg-black px-8 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, index) => {
              const itemId = item.product.id || (item.product as any)._id || "";

              return (
                <div key={`${itemId}-${index}`} className="flex gap-4 border-b border-neutral-200 pb-6 last:border-0">
                  <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-neutral-100">
                    <Image
                      src={item.product.images?.[0] || "/placeholder.jpg"}
                      alt={item.product.name}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div>
                      <h3 className="line-clamp-2 text-sm font-semibold">{item.product.name}</h3>
                      <p className="mt-1 text-sm text-neutral-600">{formatPrice(item.product.price)}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(itemId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className={qtyButton}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(itemId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className={qtyButton}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(itemId)}
                        className="cursor-pointer py-2 text-xs font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-neutral-200 p-4 sm:p-6">
            <div className="mb-4 flex justify-between text-lg font-semibold">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="flex h-14 w-full items-center justify-center rounded-full bg-black text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}