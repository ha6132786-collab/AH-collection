export default function ShippingPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* HERO SECTION (Updated with Golden Heading and Increased Height) */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} 
        />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">
            Shipping Policy
          </h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Learn about our delivery times, charges, and shipping procedures across Pakistan.
          </p>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16">
        <div className="bg-white p-8 md:p-12 rounded-lg border border-cream-dark shadow-sm text-ink/80 leading-relaxed space-y-6 text-sm md:text-base">
          
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            1. Delivery Timeframe
          </h2>
          <p>
            We process and dispatch all orders within <strong>24 to 48 hours</strong> (excluding Sundays and public holidays). Once dispatched, the standard delivery time is:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Major Cities (Lahore, Karachi, Islamabad, Faisalabad):</strong> 2-3 Working Days</li>
            <li><strong>Other Cities and Rural Areas:</strong> 3-5 Working Days</li>
          </ul>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            2. Shipping Charges
          </h2>
          <p>
            We are pleased to offer <strong>Free Shipping</strong> on all orders nationwide. There are no hidden delivery charges.
          </p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            3. Cash on Delivery (COD)
          </h2>
          <p>
            We offer Cash on Delivery all across Pakistan. You can inspect your package upon arrival and pay the courier agent in cash before accepting the parcel.
          </p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            4. Order Tracking
          </h2>
          <p>
            Once your order is dispatched, you will receive a tracking number via SMS or WhatsApp. You can use this number on our courier partner's website (TCS/Leopards) to track your package.
          </p>

          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">
            5. Incorrect Address
          </h2>
          <p>
            Please ensure your shipping address and phone number are correct. We are not responsible for delays or lost packages due to incorrect information provided by the customer.
          </p>

        </div>
      </div>
    </div>
  );
}