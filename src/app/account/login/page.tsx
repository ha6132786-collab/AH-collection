"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function CustomerLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [modal, setModal] = useState({ 
    isOpen: false, 
    title: "", 
    message: "", 
    type: "info" as "success" | "error" | "info" 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        login(data.data.user, data.data.token);
        localStorage.setItem("customerToken", data.data.token);
        localStorage.setItem("currentCustomer", JSON.stringify(data.data.user));
        
        setModal({
          isOpen: true,
          title: "Welcome Back!",
          message: "You have successfully logged in.",
          type: "success",
        });

        setTimeout(() => {
          if (data.data.user.role === "admin") {
            router.push("/admin");
          } else {
            router.push("/account");
          }
        }, 1500);
      } else {
        // Agar user blocked hai, toh specific message show karein
        let errorMessage = data.message || "Invalid credentials";
        let errorTitle = "Login Failed";

        if (data.message && data.message.toLowerCase().includes("blocked")) {
          errorTitle = "Account Blocked";
          errorMessage = "Your account has been blocked. Please contact customer support for assistance.";
        }

        setModal({
          isOpen: true,
          title: errorTitle,
          message: errorMessage,
          type: "error",
        });
      }
    } catch (error) {
      setModal({
        isOpen: true,
        title: "Error",
        message: "Something went wrong. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-cream-dark overflow-hidden flex flex-col md:flex-row">
        
        {/* LEFT COLUMN - Hidden on mobile */}
        <div className="hidden md:flex relative w-full md:w-1/2 p-10 flex-col justify-center text-white min-h-[300px]">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} />
          <div className="absolute inset-0 bg-maroon/90" />
          <div className="relative z-10">
            <h2 className="text-4xl font-serif text-gold mb-6">Welcome Back</h2>
            <p className="text-cream/90 text-sm leading-relaxed mb-8">
              Sign in to your account to track your orders, manage your wishlist, and enjoy a seamless checkout experience at AH Collection.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Track Your Orders</li>
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Saved Addresses</li>
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Quick Checkout</li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN - Always visible, full width on mobile */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif text-maroon mb-2">Sign In</h1>
            <p className="text-sm text-ink/60">Login to your AH Collection account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} className="w-full border border-cream-dark rounded-md pl-10 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-ink/40 hover:text-maroon cursor-pointer">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link href="/account/forgot-password" className="text-xs text-maroon hover:underline font-medium">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-maroon text-white py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-70">
              {isLoading ? "Signing In..." : "Sign In"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-center text-sm text-ink/60 mt-8">
            Don't have an account? <Link href="/account/register" className="text-maroon font-semibold hover:underline">Create Account</Link>
          </p>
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