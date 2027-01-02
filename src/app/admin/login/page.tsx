"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import { AuthShell, Field, buttonClass } from "@/components/account/AuthUI";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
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
          login(data.data.user, data.data.token);
          localStorage.setItem("adminToken", data.data.token);
          localStorage.setItem("isAdminLoggedIn", "true");
          setModal({ isOpen: true, title: "Welcome Back!", message: "Admin login successful.", type: "success" });
          setTimeout(() => router.push("/admin"), 1500);
        } else {
          setModal({ isOpen: true, title: "Access Denied", message: "You do not have admin privileges.", type: "error" });
        }
      } else {
        setModal({ isOpen: true, title: "Login Failed", message: data.message || "Invalid credentials", type: "error" });
      }
    } catch (error) {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Admin login"
      subtitle="Sign in to your admin account"
      aside={{ title: "Admin portal", points: ["Secure access", "Full store control", "Real-time analytics"] }}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Email address" required type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} />
        <Field label="Password" required type="password" name="password" autoComplete="current-password" toggle value={formData.password} onChange={handleChange} />
        <div className="text-right">
          <Link href="/admin/forgot-password" className="text-sm underline">Forgot password?</Link>
        </div>
        <button type="submit" disabled={isLoading} className={buttonClass}>
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <Link href="/" className="mt-8 block text-center text-sm underline">Back to store</Link>

      <Modal isOpen={modal.isOpen} onClose={() => setModal({ ...modal, isOpen: false })} title={modal.title} message={modal.message} type={modal.type} />
    </AuthShell>
  );
}