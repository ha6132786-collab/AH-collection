export default function TermsPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* HERO SECTION (Updated) */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">Terms of Service</h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Please read our terms and conditions carefully before using our website or placing an order.
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16">
        <div className="bg-white p-8 md:p-12 rounded-lg border border-cream-dark shadow-sm text-ink/80 leading-relaxed space-y-6 text-sm md:text-base">
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">1. General Overview</h2>
          <p>By accessing or using the AH Collection website, you agree to be bound by these Terms of Service...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">2. Products and Pricing</h2>
          <p>All prices are listed in Pakistani Rupees (PKR) and are subject to change without notice...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">3. Orders and Payments</h2>
          <p>We currently offer <strong>Cash on Delivery (COD)</strong> across Pakistan...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">4. Intellectual Property</h2>
          <p>All content on this website, including images, text, logos, and designs, is the property of AH Collection...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">5. Changes to Terms</h2>
          <p>We reserve the right to update or modify these Terms of Service at any time without prior notice...</p>
        </div>
      </div>
    </div>
  );
}