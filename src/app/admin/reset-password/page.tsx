"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Skeleton from "@/components/ui/Skeleton";
import { AuthShell, Field, buttonClass, errorClass } from "@/components/account/AuthUI";

function ResetForm() {
  const token = useSearchParams().get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) return setError("Passwords do not match!");
    if (password.length < 8) return setError("Password must be at least 8 characters long.");

    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });
      const data = await res.json();
      if (res.ok && data.success) setDone(true);
      else setError(data.message || "Failed to reset password.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!token || done) {
    return (
      <AuthShell title={done ? "Password reset" : "Invalid reset link"}>
        <Link href={done ? "/admin/login" : "/admin/forgot-password"} className={buttonClass}>
          {done ? "Go to admin login" : "Request new link"}
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Reset password" subtitle="Set a new admin password.">
      {error && <div role="alert" className={errorClass}>{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="New password" required type="password" autoComplete="new-password" toggle value={password} onChange={(e) => setPassword(e.target.value)} />
        <Field label="Confirm password" required type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <button type="submit" disabled={isLoading} className={buttonClass}>
          {isLoading ? "Resetting..." : "Reset password"}
        </button>
      </form>
    </AuthShell>
  );
}

export default function AdminResetPasswordPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-64" />}>
      <ResetForm />
    </Suspense>
  );
}