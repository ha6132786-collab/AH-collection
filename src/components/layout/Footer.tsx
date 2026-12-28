"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Social Icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#5b1d2b] text-cream mt-auto border-t-2 border-gold/30">
      {/* MAIN FOOTER CONTENT (5 Columns) */}
      <div className="mx-auto w-[95%] max-w-[1600px] py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt={siteConfig.name}
                width={180}
                height={90}
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-sm text-cream/80 leading-relaxed pr-2">
              Premium ladies wear. 2 piece & 3 piece suits, stitched & unstitched, embroidered collections from top brands.
            </p>
            <div className="flex gap-2 pt-2">
              <a href="#" className="bg-white/5 p-2 rounded-full text-cream hover:text-gold hover:bg-white/10 transition-colors">
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a href="#" className="bg-white/5 p-2 rounded-full text-cream hover:text-gold hover:bg-white/10 transition-colors">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href="#" className="bg-white/5 p-2 rounded-full text-cream hover:text-gold hover:bg-white/10 transition-colors">
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full text-cream hover:text-[#25D366] hover:bg-white/10 transition-colors">
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-gold text-lg mb-5 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">Shop Now</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/account" className="hover:text-gold transition-colors">My Account</Link></li>
            </ul>
          </div>

          {/* Column 3: Shop */}
          <div>
            <h4 className="font-serif text-gold text-lg mb-5 tracking-wide">Shop</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li><Link href="/shop" className="hover:text-gold transition-colors">2 Piece Suits</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">3 Piece Suits</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">Stitched</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">Unstitched</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">Embroidered</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h4 className="font-serif text-gold text-lg mb-5 tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                <span className="leading-relaxed">{siteConfig.address || "Ghulam Muhammad Abad, Madina Chowk, Faisalabad"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <span>ha6132786@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Policies */}
          <div>
            <h4 className="font-serif text-gold text-lg mb-5 tracking-wide">Policies</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li><Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund-policy" className="hover:text-gold transition-colors">Refund Policy</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-gold transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR (Cream Background) */}
      <div className="bg-cream py-4 border-t border-cream-dark">
        <div className="mx-auto w-[95%] max-w-[1600px] flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-maroon font-medium">
          <p>© {new Date().getFullYear()} AH COLLECTION. All Rights Reserved.</p>
          <p>Cash on Delivery Available</p>
        </div>
      </div>
    </footer>
  );
}