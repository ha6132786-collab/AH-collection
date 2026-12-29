"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";
import { navItems, type NavItem } from "@/lib/navigation";
import { formatPrice } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";
import Skeleton from "@/components/ui/Skeleton";

const iconButton =
  "relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-black transition-colors hover:bg-neutral-100 sm:h-11 sm:w-11";

function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

// Active route matching helper
function isItemActive(item: NavItem, pathname: string): boolean {
  if (item.href === "/") {
    return pathname === "/";
  }
  // Parent collection active if pathname matches its href or any child href
  if (item.children && item.children.length > 0) {
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
    return item.children.some(
      (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
    );
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null); // Mobile dropdown
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null); // Desktop dropdown (single active)
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { cartCount, cartTotal, setIsCartOpen } = useCart();
  const { user, isLoading } = useAuth();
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
        setOpenDesktopGroup(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close desktop dropdown on route change
  useEffect(() => {
    setOpenDesktopGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeAll = () => {
    setMobileOpen(false);
    setSearchOpen(false);
    setOpenDesktopGroup(null);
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
      {/* Announcement bar */}
      <div className="bg-black text-[11px] font-medium text-white sm:text-xs">
        <div className="container-page flex items-center justify-between gap-4 py-2">
          <p className="truncate uppercase tracking-widest">Cash on Delivery Available</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 hover:underline"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
        <div className="container-page flex h-16 items-center justify-between gap-2 lg:h-20">
          <div className="flex min-w-0 items-center gap-1 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`${iconButton} -ml-2 xl:hidden`}
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link href="/" onClick={closeAll} aria-label={`${siteConfig.name} home`} className="shrink-0">
              <Logo />
            </Link>
          </div>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden h-full xl:block">
            <ul className="flex h-full items-center gap-1">
              {navItems.map((item) => {
                const isOpen = openDesktopGroup === item.label;
                const isActive = isItemActive(item, pathname);
                return (
                  <li
                    key={item.label}
                    className="relative flex h-full items-center"
                    onMouseEnter={() => item.children && setOpenDesktopGroup(item.label)}
                    onMouseLeave={() => item.children && setOpenDesktopGroup(null)}
                  >
                    <Link
                      href={item.href}
                      onFocus={() => item.children && setOpenDesktopGroup(item.label)}
                      onBlur={(e) => {
                        if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                          setOpenDesktopGroup((prev) => (prev === item.label ? null : prev));
                        }
                      }}
                      className="flex h-full items-center px-3 text-[13px] font-semibold uppercase tracking-wide text-black"
                    >
                      {/* Underline sits right below the text, not the full header height */}
                      <span
                        className={`inline-flex items-center gap-1 border-b-2 pb-0.5 transition-colors ${
                          isActive || isOpen
                            ? "border-black"
                            : "border-transparent hover:border-black"
                        }`}
                      >
                        {item.label}
                        {item.children && (
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </span>
                    </Link>

                    {item.children && (
                      <div
                        className={`absolute left-0 top-full z-50 translate-y-2 border border-neutral-200 bg-white opacity-0 shadow-xl transition-all duration-200 ${
                          isOpen
                            ? "visible translate-y-0 opacity-100"
                            : "invisible pointer-events-none"
                        } ${item.children.length > 4 ? "w-[500px]" : "min-w-[220px]"}`}
                        onMouseEnter={() => setOpenDesktopGroup(item.label)}
                        onMouseLeave={() => setOpenDesktopGroup(null)}
                      >
                        <ul
                          className={`grid p-3 ${
                            item.children.length > 4 ? "grid-cols-2 gap-1" : "grid-cols-1"
                          }`}
                        >
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setOpenDesktopGroup(null)}
                                  className={`block rounded-md px-3 py-3 text-sm transition-colors hover:bg-neutral-100 hover:text-black ${
                                    childActive
                                      ? "bg-neutral-100 font-semibold text-black"
                                      : "text-neutral-600"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center sm:gap-1">
            <Link
              href={getAccountLink()}
              aria-label="My account"
              className="hidden h-11 items-center gap-2 rounded-full px-3 text-[13px] font-semibold uppercase tracking-wide text-black transition-colors hover:bg-neutral-100 sm:inline-flex"
            >
              <User className="h-5 w-5" />
              <span className="hidden whitespace-nowrap 2xl:inline-block">
                {isLoading ? <Skeleton className="h-3 w-16" /> : user ? "My Account" : "Login"}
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

            <Link href="/wishlist" aria-label="Wishlist" className={iconButton}>
              <span className="relative">
                <Heart className="h-5 w-5" />
                <Badge count={wishlistCount} />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping cart"
              className="inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-3 rounded-full px-2 text-black transition-colors hover:bg-neutral-100 sm:h-11 md:px-3"
            >
              <span className="relative">
                <ShoppingBag className="h-5 w-5" />
                <Badge count={cartCount} />
              </span>
              <span className="hidden whitespace-nowrap text-sm font-semibold md:inline">
                {formatPrice(cartTotal)}
              </span>
            </button>
          </div>
        </div>

        {/* Search panel */}
        <div
          inert={!searchOpen}
          className={`absolute inset-x-0 top-full border-b border-neutral-200 bg-white shadow-lg transition-all duration-200 ${
            searchOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <form onSubmit={handleSearch} role="search" className="container-page flex items-center gap-2 py-4">
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suits, brands, fabrics..."
              aria-label="Search products"
              className="h-12 min-w-0 flex-1 rounded-full bg-neutral-100 px-5 text-base text-black outline-none placeholder:text-neutral-500 focus:ring-2 focus:ring-black"
            />
            <button
              type="submit"
              className="h-12 shrink-0 cursor-pointer rounded-full bg-black px-5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 sm:px-8"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className={iconButton}
            >
              <X className="h-5 w-5" />
            </button>
          </form>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        inert={!mobileOpen}
        className={`fixed inset-0 z-[60] xl:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 px-4">
            <Link href="/" onClick={closeAll} aria-label={`${siteConfig.name} home`}>
              <Logo />
            </Link>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className={iconButton}>
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-2">
            <ul>
              {navItems.map((item) => {
                const isActive = isItemActive(item, pathname);
                return (
                  <li key={item.label} className="border-b border-neutral-100 last:border-0">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                          aria-expanded={openGroup === item.label}
                          className={`flex w-full cursor-pointer items-center justify-between py-4 text-left font-serif text-lg font-semibold ${
                            isActive ? "text-black underline decoration-2 underline-offset-4" : "text-black"
                          }`}
                        >
                          {item.label}
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              openGroup === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {openGroup === item.label && (
                          <ul className="pb-3">
                            {item.children.map((child) => {
                              const childActive = pathname === child.href;
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={closeAll}
                                    className={`block py-2.5 pl-3 text-sm hover:text-black ${
                                      childActive ? "font-semibold text-black" : "text-neutral-600"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className={`block py-4 font-serif text-lg font-semibold ${
                          isActive ? "text-black underline decoration-2 underline-offset-4" : "text-black"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-neutral-200 p-4">
            <Link
              href={getAccountLink()}
              onClick={closeAll}
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-neutral-300 text-sm font-semibold text-black hover:border-black"
            >
              <User className="h-4 w-4" />
              {isLoading ? <Skeleton className="h-3 w-24" /> : user ? "My Account" : "Login / Register"}
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-black text-sm font-semibold text-white"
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