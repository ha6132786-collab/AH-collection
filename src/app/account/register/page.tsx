"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, User, ArrowRight, Phone, CheckCircle2, Eye, EyeOff, MapPin } from "lucide-react";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "", // Will be sent as object
    password: "",
    confirmPassword: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    if (!agreeTerms) {
      setError("Please agree to the Terms & Conditions.");
      return;
    }

    setIsLoading(true);

    try {
      const registerRes = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: {
            street: formData.address,
            city: "",
            state: "",
            postalCode: "",
            country: "Pakistan",
          },
          password: formData.password,
        }),
      });

      const registerData = await registerRes.json();

      if (!registerRes.ok) {
        setError(registerData.message || "Registration failed.");
        return;
      }

      // Auto Login
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const loginData = await loginRes.json();

      if (loginRes.ok) {
        localStorage.setItem("customerToken", loginData.data.token);
        localStorage.setItem("currentCustomer", JSON.stringify(loginData.data.user));
        router.push("/account");
      } else {
        setError("Account created! Please login manually.");
        router.push("/account/login");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-cream-dark overflow-hidden flex flex-col md:flex-row">
        
        {/* LEFT COLUMN: Image - Hidden on mobile */}
        <div className="hidden md:flex relative w-full md:w-1/2 p-10 flex-col justify-center text-white min-h-[300px]">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} />
          <div className="absolute inset-0 bg-maroon/90" />
          <div className="relative z-10">
            <h2 className="text-4xl font-serif text-gold mb-6">Join AH Collection</h2>
            <p className="text-cream/90 text-sm leading-relaxed mb-8">
              Create your account today to enjoy a seamless shopping experience. Get access to exclusive offers, track your orders, and save your favorite items to your wishlist.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Faster Checkout</li>
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Saved Addresses</li>
              <li className="flex items-center gap-3 text-sm text-cream/90"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> Exclusive Member Discounts</li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Form - Always visible, full width on mobile */}
        <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto max-h-[90vh]">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-serif text-maroon mb-2">Create Account</h1>
            <p className="text-sm text-ink/60">Sign up to get started</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-4 text-center border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Name" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Email" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Phone Number" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Street Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="text" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="House No, Street" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type={showPassword ? "text" : "password"} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Create a Password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-ink/40 hover:text-maroon cursor-pointer">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                <input required type="password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Confirm Your Password" />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-1 w-4 h-4 accent-maroon cursor-pointer" />
              <label className="text-xs text-ink/70 leading-relaxed cursor-pointer" onClick={() => setAgreeTerms(!agreeTerms)}>
                I agree to the <Link href="/terms" className="text-maroon hover:underline">Terms & Conditions</Link> and <Link href="/privacy-policy" className="text-maroon hover:underline">Privacy Policy</Link>.
              </label>
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-maroon text-white py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-70">
              {isLoading ? "Creating Account..." : "Create Account"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-center text-sm text-ink/60 mt-6">
            Already have an account? <Link href="/account/login" className="text-maroon font-semibold hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}