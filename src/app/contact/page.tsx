"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/config";

const fields = [
  { name: "firstName", label: "First name", type: "text", auto: "given-name" },
  { name: "lastName", label: "Last name", type: "text", auto: "family-name" },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel" },
  { name: "email", label: "Email address", type: "email", auto: "email" },
] as const;

const emptyForm = { firstName: "", lastName: "", phone: "", email: "", message: "" };
const inputClass = "mt-1.5 w-full rounded-lg border border-neutral-300 px-4 py-3 text-base font-normal outline-none focus:border-black focus:ring-1 focus:ring-black";

export default function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        setForm(emptyForm);
        setStatus({ ok: true, text: "Message sent. We will contact you shortly." });
      } else {
        setStatus({ ok: false, text: data.message || "Failed to send message." });
      }
    } catch {
      setStatus({ ok: false, text: "Failed to send message. Please check your connection." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="container-page max-w-3xl py-10 md:py-16">
      <h1 className="font-serif text-3xl font-bold text-black md:text-5xl">Contact us</h1>
      <p className="mb-8 mt-3 text-neutral-600">
        Send us a message, or{" "}
        <a
          href={whatsappLink("Hello AH Collection, I have a question.")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-black underline underline-offset-4"
        >
          chat on WhatsApp
        </a>
        .
      </p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="block text-sm font-medium text-black">
            {f.label}
            <input required type={f.type} name={f.name} autoComplete={f.auto} value={form[f.name]} onChange={handleChange} className={inputClass} />
          </label>
        ))}
        <label className="block text-sm font-medium text-black sm:col-span-2">
          Message
          <textarea required name="message" rows={5} value={form.message} onChange={handleChange} className={inputClass} />
        </label>

        {status && (
          <p role="status" className={`text-sm font-medium sm:col-span-2 ${status.ok ? "text-black" : "text-red-600"}`}>
            {status.text}
          </p>
        )}

        <button type="submit" disabled={isSending} className="h-14 cursor-pointer rounded-full bg-black font-semibold text-white hover:bg-neutral-800 disabled:opacity-60 sm:col-span-2">
          {isSending ? "Sending…" : "Send message"}
        </button>
      </form>
    </div>
  );
}