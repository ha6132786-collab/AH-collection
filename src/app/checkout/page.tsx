"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

const contactFields = [
  { name: "firstName", label: "First name", type: "text", auto: "given-name", wide: false },
  { name: "lastName", label: "Last name", type: "text", auto: "family-name", wide: false },
  { name: "email", label: "Email address", type: "email", auto: "email", wide: false },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel", wide: false },
] as const;

const addressFields = [
  { name: "address", label: "Street address", type: "text", auto: "street-address", wide: true },
  { name: "city", label: "City", type: "text", auto: "address-level2", wide: false },
  { name: "postalCode", label: "Postal code (optional)", type: "text", auto: "postal-code", wide: false },
] as const;

const provinces = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad", "Gilgit-Baltistan", "Azad Kashmir"];

const inputClass = "mt-1.5 h-12 w-full rounded-lg border border-neutral-300 bg-white px-4 text-base font-normal outline-none focus:border-black focus:ring-1 focus:ring-black";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const { token } = useAuth();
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
    province: "Punjab",
    postalCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
          state: formData.province,
          postalCode: formData.postalCode || "38000",
          country: "Pakistan",
        },
        items: cart.map((item) => ({
          productId: item.product.id || (item.product as any)._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.images[0],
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
        setTimeout(() => router.push("/"), 2500);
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

  const popup = (
    <Modal
      isOpen={modal.isOpen}
      onClose={() => setModal({ ...modal, isOpen: false })}
      title={modal.title}
      message={modal.message}
      type={modal.type}
    />
  );

  if (cart.length === 0) {
    return (
      <div className="container-page min-h-[60vh] py-20 text-center">
        <h1 className="mb-6 font-serif text-3xl font-bold text-black">
          {modal.type === "success" ? "Thank you for your order" : "Your cart is empty"}
        </h1>
        <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800">
          Continue shopping
        </Link>
        {popup}
      </div>
    );
  }

  const renderFields = (fields: typeof contactFields | typeof addressFields) =>
    fields.map((f) => (
      <label key={f.name} className={`block text-sm font-medium text-black ${f.wide ? "sm:col-span-2" : ""}`}>
        {f.label}
        <input
          required={f.name !== "postalCode"}
          type={f.type}
          name={f.name}
          autoComplete={f.auto}
          value={formData[f.name]}
          onChange={handleChange}
          className={inputClass}
        />
      </label>
    ));

  return (
    <div className="container-page max-w-6xl py-6 md:py-10">
      <Link href="/shop" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-black">
        <ChevronLeft className="h-4 w-4" /> Back to shop
      </Link>
      <h1 className="mb-8 font-serif text-3xl font-bold text-black md:text-4xl">Checkout</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form onSubmit={handlePlaceOrder} className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="mb-4 font-serif text-lg font-bold text-black">Contact information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{renderFields(contactFields)}</div>
          </div>

          <div>
            <h2 className="mb-4 font-serif text-lg font-bold text-black">Shipping address</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {renderFields(addressFields)}
              <label className="block text-sm font-medium text-black">
                Province / region
                <select name="province" value={formData.province} onChange={handleChange} className={inputClass}>
                  {provinces.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-serif text-lg font-bold text-black">Payment method</h2>
            <label className="flex items-center gap-3 rounded-lg border-2 border-black p-4">
              <input type="radio" checked readOnly className="h-4 w-4 accent-black" />
              <span>
                <span className="block text-sm font-semibold text-black">Cash on Delivery (COD)</span>
                <span className="block text-xs text-neutral-500">Pay when your order arrives</span>
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="h-14 w-full cursor-pointer rounded-full bg-black font-semibold text-white hover:bg-neutral-800 disabled:opacity-60"
          >
            {isSubmitting ? "Placing order…" : `Place order · ${formatPrice(cartTotal)}`}
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 bg-neutral-100 p-5 md:p-6">
            <h2 className="mb-4 font-serif text-xl font-bold text-black">Order summary</h2>
            <div className="mb-5 max-h-[320px] space-y-4 overflow-y-auto">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-black">
                    {item.product.images?.[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill sizes="64px" className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="line-clamp-2 font-medium text-black">{item.product.name}</p>
                    <p className="text-neutral-500">Qty: {item.quantity}</p>
                    <p className="font-bold text-black">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-neutral-300 pt-4 text-sm text-neutral-600">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="font-medium text-black">Free</span></div>
              <div className="flex justify-between pt-2 text-lg font-bold text-black"><span>Total</span><span>{formatPrice(cartTotal)}</span></div>
            </div>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-neutral-500">
              <ShieldCheck className="h-4 w-4" /> Safe & secure shopping
            </p>
          </div>
        </aside>
      </div>
      {popup}
    </div>
  );
}