"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "@/components/ui/Icons";
import Modal from "@/components/ui/Modal";
import { PageHero } from "@/components/layout/PageShell";

const emptyForm = { firstName: "", lastName: "", phone: "", email: "", message: "" };

const highlights = [
  ["Cash on Delivery", "Pay when your order arrives safely at your doorstep."],
  ["Premium Quality", "100% original fabrics and premium stitching guaranteed."],
  ["Fast Support", "Our team is always available to assist you via WhatsApp."],
];

const fields = [
  { name: "firstName", label: "First Name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Last Name", type: "text", autoComplete: "family-name" },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email" },
] as const;

const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:border-black focus:ring-1 focus:ring-black";

const mapSrc =
  "https://www.google.com/maps?q=Madina+Chowk,+Ghulam+Muhammad+Abad,+Faisalabad&z=15&output=embed";

export default function ContactPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setModal({
          isOpen: true,
          title: "Message Sent!",
          message: "Thank you for reaching out. Our team will get back to you shortly.",
          type: "success",
        });
        setFormData(emptyForm);
      } else {
        setModal({
          isOpen: true,
          title: "Failed",
          message: data.message || "Failed to send message. Please try again.",
          type: "error",
        });
      }
    } catch {
      setModal({
        isOpen: true,
        title: "Error",
        message: "Something went wrong. Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const details = [
    { icon: MapPin, title: "Our Location", value: "Ghulam Muhammad Abad, Madina Chowk, Faisalabad, Pakistan" },
    { icon: Phone, title: "Phone Number", value: siteConfig.phoneDisplay },
    { icon: Mail, title: "Email Address", value: "ha6132786@gmail.com" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Get in Touch"
        text="We are here to help! Whether you have a question about our collections, need styling advice, or want to track your order, our team is just a message away."
      />

      <section className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-serif text-3xl font-extrabold">Contact Information</h2>
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-neutral-600">
            Have questions about our latest collections or need assistance with your order? Reach out to us, and our dedicated team will get back to you as soon as possible.
          </p>

          <ul className="mb-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {details.map(({ icon: Icon, title, value }) => (
              <li key={title} className="flex gap-4 py-5">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-bold">{title}</h3>
                  <p className="break-words text-sm text-neutral-600">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink("Hello, I have an inquiry regarding your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full border border-black font-bold hover:bg-black hover:text-white sm:w-72"
          >
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>

        <div>
          <h2 className="mb-3 font-serif text-3xl font-extrabold">Send us a Message</h2>
          <p className="mb-8 text-sm text-neutral-600">Fill out the form below and we’ll get back to you shortly.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="mb-1.5 block text-sm font-medium">{field.label}</label>
                  <input
                    id={field.name}
                    required
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={formData[field.name]}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`${inputClass} resize-none`}
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-14 w-full cursor-pointer rounded-full bg-black font-bold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      <section className="bg-neutral-100 py-12">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {highlights.map(([title, text]) => (
            <div key={title} className="border-t-2 border-black pt-4">
              <h3 className="mb-1 font-serif text-lg font-bold">{title}</h3>
              <p className="text-sm text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-[400px] w-full bg-neutral-100">
        <iframe
          src={mapSrc}
          width="100%"
          height="400"
          className="block h-full w-full border-0 grayscale"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="AH Collection Location"
        />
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