"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthShell, Field, buttonClass } from "@/components/account/AuthUI";

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setMessage(data.message || "Something went wrong.");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell title="Forgot password" subtitle="Enter your admin email to get a reset link.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Admin email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {message && <p role="status" className="text-sm">{message}</p>}
        <button type="submit" disabled={isLoading} className={buttonClass}>
          {isLoading ? "Sending..." : "Send reset link"}
        </button>
        <Link href="/admin/login" className="block text-center text-sm underline">Back to admin login</Link>
      </form>
    </AuthShell>
  );
}