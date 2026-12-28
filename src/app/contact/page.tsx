"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, ShieldCheck, Truck, Headphones, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "@/components/ui/Icons";
import Modal from "@/components/ui/Modal";

export default function ContactPage() {
  const [formData, setFormData] = useState({ 
    firstName: "", lastName: "", phone: "", email: "", message: "" 
  });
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
        setFormData({ firstName: "", lastName: "", phone: "", email: "", message: "" });
      } else {
        setModal({
          isOpen: true,
          title: "Failed",
          message: data.message || "Failed to send message. Please try again.",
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
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-cream min-h-screen">
      
      {/* 1. HERO SECTION */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">Get in Touch</h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            We are here to help! Whether you have a question about our collections, need styling advice, or want to track your order, our team is just a message away.
          </p>
        </div>
      </div>

      {/* 2. TRUST BADGES */}
      <div className="bg-white border-b border-cream-dark py-10">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center text-maroon"><Truck className="h-7 w-7" /></div>
              <h3 className="font-semibold text-ink font-serif text-lg">Cash on Delivery</h3>
              <p className="text-sm text-ink/60">Pay when your order arrives safely at your doorstep.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center text-maroon"><ShieldCheck className="h-7 w-7" /></div>
              <h3 className="font-semibold text-ink font-serif text-lg">Premium Quality</h3>
              <p className="text-sm text-ink/60">100% original fabrics and premium stitching guaranteed.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center text-maroon"><Headphones className="h-7 w-7" /></div>
              <h3 className="font-semibold text-ink font-serif text-lg">Fast Support</h3>
              <p className="text-sm text-ink/60">Our team is always available to assist you via WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAP SECTION */}
      <div className="mx-auto w-[95%] max-w-[1600px] py-16 md:py-24">
        <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm">
          <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-cream-dark">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.849393967539!2d73.09942131514817!3d31.41871498140309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922699f9a999999%3A0x7d0b4c0b9c0b0c0b!2sGhulam%20Muhammad%20Abad%2C%20Faisalabad%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="AH Collection Location"></iframe>
          </div>
        </div>
      </div>

      {/* 4. CONTACT FORM SECTION */}
      <div className="mx-auto w-[95%] max-w-[1600px] pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl border border-cream-dark bg-white">
          
          {/* LEFT: Contact Info */}
          <div className="relative p-10 md:p-14 flex flex-col justify-center text-white bg-maroon">
            <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop')" }} />
            <div className="relative z-10 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">Contact Information</h2>
                <p className="text-cream/80 text-sm leading-relaxed">Have questions about our latest collections or need assistance with your order? Reach out to us, and our dedicated team will get back to you as soon as possible.</p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3.5 rounded-full text-gold shrink-0"><MapPin className="h-6 w-6" /></div>
                  <div><h3 className="font-semibold text-cream text-lg mb-1">Our Location</h3><p className="text-sm text-cream/70 leading-relaxed">Ghulam Muhammad Abad, Madina Chowk, Faisalabad, Pakistan</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3.5 rounded-full text-gold shrink-0"><Phone className="h-6 w-6" /></div>
                  <div><h3 className="font-semibold text-cream text-lg mb-1">Phone Number</h3><p className="text-sm text-cream/70">{siteConfig.phoneDisplay}</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3.5 rounded-full text-gold shrink-0"><Mail className="h-6 w-6" /></div>
                  <div><h3 className="font-semibold text-cream text-lg mb-1">Email Address</h3><p className="text-sm text-cream/70">ha6132786@gmail.com</p></div>
                </div>
              </div>
              <div className="pt-4">
                <a href={whatsappLink("Hello, I have an inquiry regarding your products.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full bg-cream text-maroon px-8 py-4 rounded-lg font-bold uppercase tracking-wider hover:bg-gold-light transition-colors shadow-lg">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="p-10 md:p-14 bg-white flex flex-col justify-center">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-3">Send us a Message</h2>
              <p className="text-sm text-ink/60">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">First Name</label>
                  <input required type="text" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your First Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Last Name</label>
                  <input required type="text" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Last Name" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Phone Number</label>
                  <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Phone Number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Email Address</label>
                  <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Email Address" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Message</label>
                <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-maroon text-white font-bold uppercase tracking-wider py-4 rounded-md hover:bg-maroon-dark transition-colors cursor-pointer mt-2 disabled:opacity-70 flex items-center justify-center gap-2">
                {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* MODAL */}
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