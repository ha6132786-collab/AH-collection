"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function AdminLoginPage() {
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
        if (data.data.user.role === "admin") {
          // Auth Context mein save karein
          login(data.data.user, data.data.token);
          
          // LocalStorage mein bhi save karein (taake admin layout check kar sake)
          localStorage.setItem("adminToken", data.data.token);
          localStorage.setItem("isAdminLoggedIn", "true");

          setModal({
            isOpen: true,
            title: "Welcome Back!",
            message: "Admin login successful.",
            type: "success",
          });

          setTimeout(() => {
            router.push("/admin");
          }, 1500);
        } else {
          setModal({
            isOpen: true,
            title: "Access Denied",
            message: "You do not have admin privileges.",
            type: "error",
          });
        }
      } else {
        setModal({
          isOpen: true,
          title: "Login Failed",
          message: data.message || "Invalid credentials",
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
        
        {/* LEFT COLUMN: Background Image + Content - Hidden on mobile */}
        <div className="hidden md:flex relative w-full md:w-1/2 p-10 flex-col justify-center text-white min-h-[300px]">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }}
          />
          <div className="absolute inset-0 bg-maroon/90" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="h-8 w-8 text-gold" />
            </div>
            <h2 className="text-4xl font-serif text-gold mb-6">Admin Portal</h2>
            <p className="text-cream/90 text-sm leading-relaxed mb-8">
              Welcome to the AH Collection management system. Sign in with your secure credentials to manage products, orders, and customers.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-cream/90">
                <ShieldCheck className="h-5 w-5 text-gold shrink-0" /> Secure Access
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/90">
                <ShieldCheck className="h-5 w-5 text-gold shrink-0" /> Full Store Control
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/90">
                <ShieldCheck className="h-5 w-5 text-gold shrink-0" /> Real-time Analytics
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Login Form - Always visible, full width on mobile */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif text-maroon mb-2">Secure Login</h1>
            <p className="text-sm text-ink/60">Sign in to your Admin Account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input 
                  required 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" 
                  placeholder="admin@example.com" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input 
                  required 
                  type={showPassword ? "text" : "password"} 
                  name="password" 
                  value={formData.password} 
                  onChange={handleChange} 
                  className="w-full border border-cream-dark rounded-md pl-10 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" 
                  placeholder="••••••••" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-3 text-ink/40 hover:text-maroon cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading} 
              className="w-full bg-maroon text-white py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? "Signing In..." : "Secure Login"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-8 text-center border-t border-cream-dark pt-6">
            <Link href="/" className="text-sm text-ink/60 hover:text-maroon transition-colors flex items-center justify-center gap-2 cursor-pointer">
              &larr; Back to Store
            </Link>
          </div>
        </div>
      </div>

      {/* Reusable Modal */}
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