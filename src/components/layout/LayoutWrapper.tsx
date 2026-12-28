"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import CartDrawer from "./CartDrawer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // 1. Admin panel ke liye check
  const isAdmin = pathname.startsWith("/admin");

  // 2. Auth pages (Login, Register, Forgot Password, Reset Password) ke liye check
  const isAuthPage = 
    pathname === "/account/login" || 
    pathname === "/account/register" || 
    pathname === "/account/forgot-password" || 
    pathname.startsWith("/account/reset-password");

  // Agar Admin ya Auth page hai, toh sirf content dikhayein (bina Header/Footer)
  if (isAdmin || isAuthPage) {
    return <main className="flex-1">{children}</main>;
  }

  // Normal pages (Home, Shop, Contact, Account, etc.) ke liye poora layout
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CartDrawer />
    </>
  );
}