"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { ChevronLeft, ShieldCheck, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const orderData = {
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: {
          street: formData.address,
          city: formData.city,
          state: "Punjab",
          postalCode: formData.postalCode || "38000",
          country: "Pakistan",
        },
        items: cart.map(item => ({
          productId: item.product.id || (item.product as any)._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.images[0]
        })),
        totalAmount: cartTotal,
        paymentMethod: "Cash on Delivery",
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (data.success) {
        setModal({
          isOpen: true,
          title: "Order Placed!",
          message: "Thank you for your order. We will contact you shortly for confirmation.",
          type: "success",
        });
        clearCart();
        setTimeout(() => {
          router.push("/");
        }, 2500);
      } else {
        setModal({
          isOpen: true,
          title: "Order Failed",
          message: data.message || "Something went wrong. Please try again.",
          type: "error",
        });
      }
    } catch (error) {
      setModal({
        isOpen: true,
        title: "Error",
        message: "Failed to place order. Please check your connection.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-3xl font-serif text-maroon mb-4">Your Cart is Empty</h1>
        <Link href="/" className="text-maroon font-semibold hover:underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-10">
      <div className="mx-auto w-[95%] max-w-[1200px]">
        
        <Link href="/" className="inline-flex items-center text-sm font-medium text-maroon hover:underline mb-6">
          <ChevronLeft className="h-4 w-4 mr-1" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Side: Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-cream-dark shadow-sm">
            <h2 className="text-2xl font-serif text-maroon mb-6">Checkout Details</h2>
            
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-semibold text-ink mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">First Name</label>
                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Your First Name" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Last Name</label>
                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Your Last Name" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Email Address</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Phone Number</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="0300 1234567" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h3 className="text-lg font-semibold text-ink mb-4">Shipping Address</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Street Address</label>
                    <input required type="text" name="address" value={formData.address} onChange={handleChange} placeholder="House No, Street, Area" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">City</label>
                    <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Your City" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Postal Code (Optional)</label>
                    <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="Postal Code" className="w-full border border-cream-dark rounded-md px-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-lg font-semibold text-ink mb-4">Payment Method</h3>
                <div className="border-2 border-maroon bg-cream/50 p-4 rounded-md flex items-center gap-3">
                  <input type="radio" checked readOnly className="accent-maroon w-4 h-4" />
                  <div>
                    <p className="text-sm font-semibold text-ink">Cash on Delivery (COD)</p>
                    <p className="text-xs text-ink/60">Pay when your order arrives</p>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-maroon text-white font-bold uppercase tracking-wider py-4 rounded-md hover:bg-maroon-dark transition-colors disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing...</> : "Place Order (COD)"}
              </button>
            </form>
          </div>

          {/* Right Side: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-lg border border-cream-dark shadow-sm sticky top-28">
              <h2 className="text-xl font-serif text-maroon mb-4 border-b border-cream-dark pb-3">Order Summary</h2>
              
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 mb-6">
                {cart.map((item, index) => {
                  const itemId = item.product.id || (item.product as any)._id || index;
                  return (
                    <div key={`${itemId}-${index}`} className="flex gap-4">
                      <div className="relative h-20 w-16 shrink-0 rounded-md overflow-hidden bg-cream">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-sm font-semibold text-ink line-clamp-2">{item.product.name}</p>
                          <p className="text-xs text-ink/60 mt-1">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-bold text-maroon">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-cream-dark pt-4 space-y-3">
                <div className="flex justify-between text-sm text-ink/70">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-ink/70">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-maroon border-t border-cream-dark pt-3">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink/50">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                <span>Safe & Secure Shopping</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
}