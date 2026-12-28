export default function RefundPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* HERO SECTION (Updated) */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }} />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">Refund & Return Policy</h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Understand our policy regarding returns, exchanges, and refunds for your orders.
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16">
        <div className="bg-white p-8 md:p-12 rounded-lg border border-cream-dark shadow-sm text-ink/80 leading-relaxed space-y-6 text-sm md:text-base">
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">1. Return Policy</h2>
          <p>At AH Collection, customer satisfaction is our priority. We accept returns or exchanges only in the following cases:</p>
          <ul className="list-disc pl-5 space-y-2"><li>The product received is damaged or defective.</li><li>The wrong product or size was delivered.</li></ul>
          <p><strong>Note:</strong> For unstitched fabrics, returns are only accepted if the fabric is unused, uncut, and in its original packaging.</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">2. Timeframe for Returns</h2>
          <p>You must notify us within <strong>48 hours</strong> of receiving your order...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">3. Refunds</h2>
          <p>Once your return is received and inspected, we will notify you of the approval or rejection...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">4. Non-Returnable Items</h2>
          <p>Items that have been cut, stitched, washed, or altered cannot be returned or exchanged...</p>
          <h2 className="text-xl font-bold text-maroon mt-8 font-sans">5. Shipping Costs for Returns</h2>
          <p>If the return is due to our error (damaged/wrong item), we will bear the shipping cost...</p>
        </div>
      </div>
    </div>
  );
}