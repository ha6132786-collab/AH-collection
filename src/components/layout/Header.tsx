"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext"; // Import Wishlist
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { navItems } from "@/lib/navigation";
import { formatPrice } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";

const iconButton =
  "relative inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-gold-light cursor-pointer";

function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold leading-none text-maroon-dark">
      {count > 99 ? "99+" : count}
    </span>
  );
}

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { cartCount, cartTotal, setIsCartOpen } = useCart();
  const { user, isLoading } = useAuth();
  
  // Wishlist Context se count lein
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    closeAll();
    router.push(`/shop?search=${encodeURIComponent(q)}`);
  };

  const getAccountLink = () => {
    if (isLoading) return "/account/login";
    if (!user) return "/account/login";
    return "/account"; 
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-cream border-b border-cream-dark text-[11px] font-medium text-maroon sm:text-xs">
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-4 px-4 py-2 md:px-8">
          <p className="truncate">Cash on Delivery Available</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 transition-colors hover:text-maroon-dark hover:underline cursor-pointer"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main sticky header */}
      <header className="sticky top-0 z-50 bg-maroon shadow-md">
        <div className="mx-auto flex h-20 w-full max-w-[1920px] items-center justify-between gap-4 px-4 md:px-8 xl:h-24">
          
          {/* Left: hamburger (mobile) + logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`${iconButton} xl:hidden`}
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link
              href="/"
              onClick={closeAll}
              aria-label={`${siteConfig.name} home`}
              className="block shrink-0"
            >
              <Image
                src="/images/logo.png"
                alt={`${siteConfig.name} - ${siteConfig.tagline}`}
                width={400}
                height={200}
                priority
                className="h-16 w-auto sm:h-20 xl:h-24"
              />
            </Link>
          </div>

          {/* Center: desktop navigation */}
          <nav aria-label="Main navigation" className="hidden h-full xl:block">
            <ul className="flex h-full items-center gap-2">
              {navItems.map((item) => (
                <li
                  key={item.label}
                  className="group relative flex h-full items-center"
                >
                  <Link
                    href={item.href}
                    className="flex h-full items-center gap-1 px-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:text-gold-light"
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                  </Link>

                  {item.children && (
                    <div className={`invisible absolute left-0 top-full z-50 translate-y-2 border-t-2 border-gold bg-white opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${item.children.length > 4 ? "w-[500px]" : "min-w-[220px]"}`}>
                      <ul className={`py-2 grid ${item.children.length > 4 ? "grid-cols-2 gap-1" : "grid-cols-1"}`}>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-cream hover:text-maroon"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: account, search, wishlist, cart */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            <Link
              href={getAccountLink()}
              aria-label="My account"
              className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:text-gold-light sm:inline-flex cursor-pointer"
            >
              <User className="h-5 w-5" />
              <span className="hidden xl:inline">
                {user ? "My Account" : "Login"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="Search"
              aria-expanded={searchOpen}
              className={iconButton}
            >
              <Search className="h-5 w-5" />
            </button>

            <Link href="/wishlist" aria-label="Wishlist" className={`${iconButton} cursor-pointer`}>
              <Heart className="h-5 w-5" />
              <Badge count={wishlistCount} />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping cart"
              className="relative inline-flex h-11 items-center gap-2 rounded-full px-3 text-white transition-colors hover:text-gold-light cursor-pointer"
            >
              <span className="relative">
                <ShoppingBag className="h-5 w-5" />
                <Badge count={cartCount} />
              </span>
              <span className="hidden text-sm font-semibold md:inline">
                {formatPrice(cartTotal)}
              </span>
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div
          inert={!searchOpen}
          className={`absolute inset-x-0 top-full border-b border-cream-dark bg-cream shadow-md transition-all duration-200 ${
            searchOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <form
            onSubmit={handleSearch}
            role="search"
            className="mx-auto flex w-full max-w-[1920px] items-center gap-2 px-4 py-4 md:px-8"
          >
            <Search className="hidden h-5 w-5 shrink-0 text-maroon sm:block" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suits, brands, fabrics..."
              className="h-12 w-full rounded-md border border-cream-dark bg-white px-4 text-base text-ink outline-none transition-colors focus:border-gold"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-md bg-maroon px-6 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark sm:px-8 cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-maroon transition-colors hover:bg-cream-dark cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </form>
        </div>
      </header>

      {/* Mobile slide-in menu */}
      <div
        inert={!mobileOpen}
        className={`fixed inset-0 z-[60] xl:hidden ${
          mobileOpen ? "" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute left-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-cream shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between bg-maroon px-4 py-2">
            <Link href="/" onClick={closeAll} aria-label={`${siteConfig.name} home`}>
              <Image
                src="/images/logo.png"
                alt={siteConfig.name}
                width={400}
                height={200}
                className="h-14 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className={iconButton}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-2 py-3"
          >
            <ul>
              {navItems.map((item) => (
                <li
                  key={item.label}
                  className="border-b border-cream-dark last:border-0"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenGroup(openGroup === item.label ? null : item.label)
                        }
                        aria-expanded={openGroup === item.label}
                        className="flex w-full items-center justify-between px-3 py-4 text-left text-sm font-semibold uppercase tracking-wide text-maroon cursor-pointer"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            openGroup === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openGroup === item.label && (
                        <ul className="mb-2 ml-3 border-l-2 border-gold/60 pl-3">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeAll}
                                className="block px-3 py-2.5 text-sm text-ink/80 transition-colors hover:text-maroon"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="block px-3 py-4 text-sm font-semibold uppercase tracking-wide text-maroon"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-cream-dark p-4">
            <Link
              href={getAccountLink()}
              onClick={closeAll}
              className="flex items-center gap-2 text-sm font-medium text-maroon cursor-pointer"
            >
              <User className="h-4 w-4" />
              {user ? "My Account" : "Login / Register"}
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}