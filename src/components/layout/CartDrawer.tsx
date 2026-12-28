"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity cursor-pointer" 
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cream-dark px-6 py-4">
          <h2 className="font-serif text-xl text-maroon flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" /> Shopping Cart
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)} 
            className="text-ink/60 hover:text-maroon cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-ink/50">
              <ShoppingBag className="h-16 w-16 mb-4 text-cream-dark" />
              <p>Your cart is empty</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-maroon font-medium hover:underline cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, index) => {
              const itemId = item.product.id || (item.product as any)._id || "";
              
              return (
                <div key={`${itemId}-${index}`} className="flex gap-4 border-b border-cream-dark pb-6">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-cream">
                    <Image src={item.product.images?.[0] || "/placeholder.jpg"} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-sm text-ink line-clamp-2">{item.product.name}</h3>
                      <p className="text-sm font-bold text-maroon mt-1">{formatPrice(item.product.price)}</p>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-cream-dark rounded-md">
                        <button 
                          onClick={() => updateQuantity(itemId, item.quantity - 1)} 
                          className="px-2 py-1 text-ink/60 hover:text-maroon cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(itemId, item.quantity + 1)} 
                          className="px-2 py-1 text-ink/60 hover:text-maroon cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(itemId)} 
                        className="text-xs text-red-500 hover:underline cursor-pointer"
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

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-cream-dark p-6 bg-cream/30">
            <div className="flex justify-between font-semibold text-lg mb-4 text-ink">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <Link 
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="flex w-full items-center justify-center rounded-md bg-maroon px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark cursor-pointer"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}