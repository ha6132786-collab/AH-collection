"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Eye, EyeOff, Loader2, CheckCircle2, ArrowLeft, AlertTriangle } from "lucide-react";
import Modal from "@/components/ui/Modal";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  // Agar token nahi hai URL mein
  if (!token) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-cream-dark p-8 text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-maroon mb-4">Invalid Reset Link</h1>
          <p className="text-sm text-ink/60 mb-6">
            The reset link is missing a valid token. Please request a new password reset email.
          </p>
          <Link href="/account/forgot-password" className="inline-block bg-maroon text-white px-6 py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors">
            Request New Link
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (passwords.new !== passwords.confirm) {
      setError("Passwords do not match!");
      return;
    }

    if (passwords.new.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: passwords.new }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        setModal({
          isOpen: true,
          title: "Success!",
          message: "Your password has been reset successfully. Redirecting to login...",
          type: "success",
        });
        setTimeout(() => router.push("/account/login"), 2500);
      } else {
        setError(data.message || "Failed to reset password. The link may be expired.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-cream-dark p-8 text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-maroon mb-2">Password Reset!</h1>
          <p className="text-sm text-ink/60 mb-6">
            Your password has been changed successfully. You can now login with your new password.
          </p>
          <Link href="/account/login" className="inline-block bg-maroon text-white px-6 py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-cream-dark p-8">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-maroon/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="h-8 w-8 text-maroon" />
          </div>
          <h1 className="text-3xl font-serif text-maroon mb-2">Reset Password</h1>
          <p className="text-sm text-ink/60">Set your new password below.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-4 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
              <input
                required
                type={showPassword ? "text" : "password"}
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                className="w-full border border-cream-dark rounded-md pl-10 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none"
                placeholder="Enter new password"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-ink/40 hover:text-maroon cursor-pointer">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
              <input
                required
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none"
                placeholder="Confirm new password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-maroon text-white py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" /> Resetting...</> : "Reset Password"}
          </button>

          <div className="text-center pt-4 border-t border-cream-dark">
            <Link href="/account/login" className="inline-flex items-center gap-2 text-sm text-maroon hover:underline font-medium">
              <ArrowLeft className="h-4 w-4" /> Back to Login
            </Link>
          </div>
        </form>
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-cream"><Loader2 className="h-8 w-8 text-maroon animate-spin" /></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}