"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Package, Tags, ShoppingCart, Users, LogOut, Menu, X, Store, MessageSquare } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { LogoMark } from "@/components/ui/Logo";
import Skeleton from "@/components/ui/Skeleton";

const publicPaths = ["/admin/login", "/admin/forgot-password", "/admin/reset-password"];

const menuItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tags },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Contacts", href: "/admin/contacts", icon: MessageSquare },
];

const linkClass = "flex w-full cursor-pointer items-center gap-3 rounded-full px-4 py-3 text-sm font-medium transition-colors";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isPublic = publicPaths.includes(pathname);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isPublic || isLoading) return;
    if (!user) router.push("/admin/login");
    else if (user.role !== "admin") router.push("/");
  }, [user, isLoading, router, isPublic]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("adminToken");
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/admin/login");
  };

  if (isPublic) return <>{children}</>;

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-12 w-56" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-neutral-50">
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-black text-white transition-transform duration-300 lg:visible lg:translate-x-0 ${
          isSidebarOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <div>
              <p className="font-serif text-sm font-bold tracking-widest">AH COLLECTION</p>
              <p className="text-[10px] uppercase tracking-widest text-neutral-400">Admin panel</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} aria-label="Close menu" className="cursor-pointer p-1 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {menuItems.map(({ name, href, icon: Icon, exact }) => {
            const isActive = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link key={name} href={href} className={`${linkClass} ${isActive ? "bg-white text-black" : "text-neutral-300 hover:bg-white/10"}`}>
                <Icon className="h-5 w-5" /> {name}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-3">
          <Link href="/" className={`${linkClass} text-neutral-300 hover:bg-white/10`}>
            <Store className="h-5 w-5" /> Back to store
          </Link>
          <button onClick={handleLogout} className={`${linkClass} text-red-400 hover:bg-red-600/20`}>
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-neutral-200 bg-white px-4 md:px-8">
          <button onClick={() => setIsSidebarOpen(true)} aria-label="Open menu" className="cursor-pointer p-2 lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <p className="hidden text-sm font-semibold sm:block">{user.name}</p>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </div>
      </div>
    </div>
  );
}