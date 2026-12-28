export default function PrivacyPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* HERO SECTION (Updated: Golden Heading, Increased Height, Smaller Paragraph) */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} 
        />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">
            Privacy Policy
          </h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16">
        <div className="bg-white p-8 md:p-12 rounded-lg border border-cream-dark shadow-sm text-ink/80 leading-relaxed space-y-6 text-sm md:text-base">
          
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            1. Information We Collect
          </h2>
          <p>When you visit AH Collection and place an order, we collect certain information to process your purchase. This includes your name, email address, phone number, shipping address, and payment details (for Cash on Delivery, no financial data is stored online).</p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            2. How We Use Your Information
          </h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Process and fulfill your orders (including Cash on Delivery orders).</li>
            <li>Communicate with you regarding your order status via WhatsApp, SMS, or phone call.</li>
            <li>Improve our website, product offerings, and customer service.</li>
            <li>Send promotional offers (only if you have opted in).</li>
          </ul>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            3. Sharing Your Information
          </h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your address with our courier partners (like TCS, Leopards) solely for the purpose of delivering your order.</p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            4. Security
          </h2>
          <p>We take reasonable precautions to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            5. Contact Us
          </h2>
          <p>If you have any questions about this Privacy Policy, please contact us at <strong>0303 0149250</strong> or email us at <strong>ha6132786@gmail.com</strong>.</p>
        </div>
      </div>
    </div>
  );
}