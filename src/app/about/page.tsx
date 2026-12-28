import Image from "next/image";
import { CheckCircle2, Award, HeartHandshake, ShieldCheck, Gem, Sparkles, TrendingUp, Star } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-cream min-h-screen">
      
      {/* HERO SECTION (Updated) */}
      <div className="relative py-24 md:py-28 px-4 text-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-maroon/85" />
        
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4 drop-shadow-md">About AH Collection</h1>
          <p className="text-cream/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Discover the story behind AH Collection. We are dedicated to bringing you the finest premium fabrics and elegant designs, straight from the heart of Faisalabad.
          </p>
        </div>
      </div>

      {/* 2. OUR STORY SECTION */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] md:h-[500px] w-full rounded-xl overflow-hidden shadow-lg border border-cream-dark">
            <Image src="https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=800&auto=format&fit=crop" alt="AH Collection Premium Fabrics" fill className="object-cover object-top" />
          </div>
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon/10 text-maroon text-sm font-semibold">
              <Award className="h-4 w-4" /> Our Journey
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-maroon leading-tight">Elevating Your Everyday Style</h2>
            <p className="text-ink/70 leading-relaxed text-sm md:text-base">Welcome to <strong>AH Collection</strong>, your ultimate destination for premium ladies wear in Pakistan. Based in the heart of Faisalabad, we began our journey with a simple vision: to provide high-quality, elegant, and comfortable clothing that makes every woman feel confident.</p>
            <p className="text-ink/70 leading-relaxed text-sm md:text-base">Whether you are looking for breathable unstitched lawn for summer, warm khaddar for winter, or intricately embroidered chiffon suits for a wedding, we source only the best fabrics from top brands to ensure you get the best value for your money.</p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm font-medium text-ink/80"><CheckCircle2 className="h-5 w-5 text-gold" /> Authentic & Top-Quality Fabrics</li>
              <li className="flex items-center gap-3 text-sm font-medium text-ink/80"><CheckCircle2 className="h-5 w-5 text-gold" /> Unique & Elegant Designs</li>
              <li className="flex items-center gap-3 text-sm font-medium text-ink/80"><CheckCircle2 className="h-5 w-5 text-gold" /> Nationwide Cash on Delivery</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. MISSION & VISION SECTION */}
      <div className="bg-white py-16 border-y border-cream-dark">
        <div className="mx-auto w-[95%] max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-cream/50 p-8 rounded-xl border border-cream-dark">
              <div className="w-12 h-12 bg-maroon text-gold rounded-full flex items-center justify-center mb-4"><TrendingUp className="h-6 w-6" /></div>
              <h3 className="text-2xl font-serif text-maroon mb-3">Our Mission</h3>
              <p className="text-ink/70 leading-relaxed text-sm">To empower women across Pakistan by providing them with access to premium, stylish, and comfortable clothing without the hassle of visiting physical stores. We aim to make high-end fashion affordable and accessible to everyone through our seamless online platform.</p>
            </div>
            <div className="bg-cream/50 p-8 rounded-xl border border-cream-dark">
              <div className="w-12 h-12 bg-maroon text-gold rounded-full flex items-center justify-center mb-4"><Sparkles className="h-6 w-6" /></div>
              <h3 className="text-2xl font-serif text-maroon mb-3">Our Vision</h3>
              <p className="text-ink/70 leading-relaxed text-sm">To become Pakistan's most trusted and beloved online boutique for ladies fashion. We envision a future where every wardrobe features an AH Collection piece, known for its unmatched quality, elegant designs, and exceptional customer service.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WHY CHOOSE US (VALUES) SECTION */}
      <div className="mx-auto w-[95%] max-w-[1200px] py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-maroon mb-4">Why Choose AH Collection?</h2>
          <p className="text-ink/70 text-sm md:text-base max-w-2xl mx-auto">We strive to provide an exceptional shopping experience from the moment you browse our website to the moment your parcel arrives.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 rounded-lg bg-white border border-cream-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="mx-auto w-14 h-14 bg-maroon/5 rounded-full flex items-center justify-center text-maroon mb-4"><Gem className="h-7 w-7" /></div>
            <h3 className="font-serif text-xl text-maroon mb-2">Uncompromised Quality</h3>
            <p className="text-sm text-ink/70 leading-relaxed">We handpick every piece to ensure the fabric, stitching, and embroidery meet our premium standards.</p>
          </div>
          <div className="p-8 rounded-lg bg-white border border-cream-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="mx-auto w-14 h-14 bg-maroon/5 rounded-full flex items-center justify-center text-maroon mb-4"><HeartHandshake className="h-7 w-7" /></div>
            <h3 className="font-serif text-xl text-maroon mb-2">Customer First Approach</h3>
            <p className="text-sm text-ink/70 leading-relaxed">Your satisfaction is our priority. Our support team is always available on WhatsApp to assist you.</p>
          </div>
          <div className="p-8 rounded-lg bg-white border border-cream-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="mx-auto w-14 h-14 bg-maroon/5 rounded-full flex items-center justify-center text-maroon mb-4"><ShieldCheck className="h-7 w-7" /></div>
            <h3 className="font-serif text-xl text-maroon mb-2">Secure & Reliable</h3>
            <p className="text-sm text-ink/70 leading-relaxed">With Cash on Delivery nationwide, you shop with complete peace of mind. Pay only when you receive.</p>
          </div>
        </div>
      </div>

      {/* 5. TESTIMONIALS SECTION */}
      <div className="bg-white py-16 border-y border-cream-dark">
        <div className="mx-auto w-[95%] max-w-[1200px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-maroon mb-4">What Our Customers Say</h2>
            <p className="text-ink/70 text-sm md:text-base max-w-2xl mx-auto">Don't just take our word for it. Here is what our lovely customers have to say about their experience with AH Collection.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-cream/50 p-8 rounded-xl border border-cream-dark relative">
              <div className="flex text-gold mb-4"><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /></div>
              <p className="text-ink/80 italic text-sm leading-relaxed mb-6">"The quality of the lawn suit I ordered was beyond my expectations. The fabric is so soft and the colors are exactly as shown in the pictures. Highly recommended!"</p>
              <div><h4 className="font-bold text-maroon">Ayesha Khan</h4><p className="text-xs text-ink/50">Lahore</p></div>
            </div>
            <div className="bg-cream/50 p-8 rounded-xl border border-cream-dark relative">
              <div className="flex text-gold mb-4"><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /></div>
              <p className="text-ink/80 italic text-sm leading-relaxed mb-6">"I was a bit hesitant to order online, but the Cash on Delivery option gave me peace of mind. The delivery was fast and the dress was beautifully packed."</p>
              <div><h4 className="font-bold text-maroon">Fatima Ali</h4><p className="text-xs text-ink/50">Karachi</p></div>
            </div>
            <div className="bg-cream/50 p-8 rounded-xl border border-cream-dark relative">
              <div className="flex text-gold mb-4"><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /></div>
              <p className="text-ink/80 italic text-sm leading-relaxed mb-6">"AH Collection has become my go-to store for every occasion. Their embroidered chiffon suits are absolutely stunning. Customer service is top-notch!"</p>
              <div><h4 className="font-bold text-maroon">Zainab R.</h4><p className="text-xs text-ink/50">Islamabad</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}