"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import Modal from "@/components/ui/Modal";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setModal({
          isOpen: true,
          title: "Failed",
          message: data.message || "Could not send reset email. Please try again.",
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
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-cream-dark p-8">
        
        {isSubmitted ? (
          <div className="text-center">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-serif text-maroon mb-2">Email Sent!</h2>
            <p className="text-sm text-ink/60 mb-6">
              We have sent a password reset link to <strong>{email}</strong>. Please check your inbox.
            </p>
            <Link href="/account/login" className="inline-block bg-maroon text-white px-6 py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors">
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-maroon/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-maroon" />
              </div>
              <h1 className="text-3xl font-serif text-maroon mb-2">Forgot Password?</h1>
              <p className="text-sm text-ink/60">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-ink/40" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-cream-dark rounded-md pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-maroon outline-none"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-maroon text-white py-3 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : "Send Reset Link"}
              </button>

              <div className="text-center pt-4 border-t border-cream-dark">
                <Link href="/account/login" className="inline-flex items-center gap-2 text-sm text-maroon hover:underline font-medium">
                  <ArrowLeft className="h-4 w-4" /> Back to Login
                </Link>
              </div>
            </form>
          </>
        )}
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