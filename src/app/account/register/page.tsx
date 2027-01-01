"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AuthShell, Field, buttonClass, errorClass } from "@/components/account/AuthUI";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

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
          address: { street: formData.address, city: "", state: "", postalCode: "", country: "Pakistan" },
          password: formData.password,
        }),
      });
      const registerData = await registerRes.json();

      if (!registerRes.ok) {
        setError(registerData.message || "Registration failed.");
        return;
      }

      // Auto login
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, password: formData.password }),
      });
      const loginData = await loginRes.json();

      if (loginRes.ok) {
        login(loginData.data.user, loginData.data.token);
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
    <AuthShell
      title="Create account"
      subtitle="Sign up to get started"
      aside={{ title: "Join AH Collection", points: ["Faster checkout", "Saved addresses", "Exclusive member discounts"] }}
    >
      {error && <div role="alert" className={errorClass}>{error}</div>}

      <form onSubmit={handleRegister} className="space-y-4">
        <Field label="Full name" required autoComplete="name" value={formData.name} onChange={set("name")} />
        <Field label="Email address" required type="email" autoComplete="email" value={formData.email} onChange={set("email")} />
        <Field label="Phone number" required type="tel" autoComplete="tel" value={formData.phone} onChange={set("phone")} />
        <Field label="Street address" required autoComplete="street-address" placeholder="House no, street" value={formData.address} onChange={set("address")} />
        <Field label="Password" required type="password" autoComplete="new-password" toggle value={formData.password} onChange={set("password")} />
        <Field label="Confirm password" required type="password" autoComplete="new-password" value={formData.confirmPassword} onChange={set("confirmPassword")} />

        <label className="flex cursor-pointer items-start gap-3 text-sm text-neutral-600">
          <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-0.5 h-4 w-4 accent-black" />
          <span>
            I agree to the <Link href="/terms" className="text-black underline">Terms & Conditions</Link> and{" "}
            <Link href="/privacy-policy" className="text-black underline">Privacy Policy</Link>.
          </span>
        </label>

        <button type="submit" disabled={isLoading} className={buttonClass}>
          {isLoading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Already have an account?{" "}
        <Link href="/account/login" className="font-semibold text-black underline">Login</Link>
      </p>
    </AuthShell>
  );
}