"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";

const columns = {
  quick: [
    { label: "Home", href: "/" },
    { label: "Shop Now", href: "/shop" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "My Account", href: "/account" },
  ],
  shop: [
    { label: "2 Piece Suits", href: "/shop" },
    { label: "3 Piece Suits", href: "/shop" },
    { label: "Stitched", href: "/shop" },
    { label: "Unstitched", href: "/shop" },
    { label: "Embroidered", href: "/shop" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Shipping Policy", href: "/shipping-policy" },
  ],
};

const heading = "mb-4 text-sm font-bold uppercase tracking-widest text-white";
const socialLink =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-black";

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className={heading}>{title}</h4>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="inline-block py-1.5 text-sm text-neutral-400 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { facebook, instagram } = siteConfig.social;

  return (
    <footer className="mt-auto bg-black text-white">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-5 lg:py-16">
        <div className="col-span-2 space-y-5 md:col-span-3 lg:col-span-1">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
            <Logo />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-400">{siteConfig.description}</p>
          <div className="flex gap-2">
            {facebook && (
              <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialLink}>
                <FacebookIcon className="h-4 w-4" />
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialLink}>
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={socialLink}>
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <LinkColumn title="Quick Links" links={columns.quick} />
        <LinkColumn title="Shop" links={columns.shop} />

        <div className="col-span-2 md:col-span-1">
          <h4 className={heading}>Contact Us</h4>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
              <span className="leading-relaxed">{siteConfig.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-white" />
              <span>{siteConfig.phoneDisplay}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-white" />
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <LinkColumn title="Policies" links={columns.policies} />
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-2 pb-24 pt-5 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:pb-5 sm:pr-24 lg:pr-28">
          <p>© {new Date().getFullYear()} AH COLLECTION. All Rights Reserved.</p>
          <p>Cash on Delivery Available</p>
        </div>
      </div>
    </footer>
  );
}