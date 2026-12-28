"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LayoutDashboard, Package, Tags, ShoppingCart, Users, LogOut, Menu, X, Store, MessageSquare } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  
  // State for mobile sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/admin/login") return;
    if (!isLoading) {
      if (!user) {
        router.push("/admin/login");
      } else if (user.role !== "admin") {
        router.push("/");
      }
    }
  }, [user, isLoading, router, pathname]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="flex h-screen items-center justify-center bg-cream/30">
        <p className="text-lg font-medium text-maroon animate-pulse">Loading Dashboard...</p>
      </div>
    );
  }

  const menuItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Categories", href: "/admin/categories", icon: Tags },
    { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Contacts", href: "/admin/contacts", icon: MessageSquare },
  ];

  return (
    <div className="flex min-h-screen bg-cream font-sans">
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop: Fixed, Mobile: Slide-in */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#5b1d2b] text-white shadow-2xl transition-transform duration-300 ease-in-out w-64
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0
        `}
      >
        <div className="flex h-20 items-center justify-between px-6 border-b border-white/10">
          <div>
            <h1 className="font-serif text-2xl font-bold text-gold tracking-wide">AH Collection</h1>
            <p className="text-[10px] text-white/60 uppercase tracking-widest mt-0.5">Admin Panel</p>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white cursor-pointer">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto hide-scrollbar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            
            return (
              <Link 
                key={item.name}
                href={item.href} 
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 cursor-pointer group ${
                  isActive 
                    ? 'bg-white/10 text-gold font-semibold shadow-sm' 
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 transition-colors ${isActive ? 'text-gold' : 'text-white/50 group-hover:text-white'}`} />
                <span className="text-sm tracking-wide">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
          >
            <Store className="h-5 w-5" />
            <span className="text-sm">Back to Store</span>
          </Link>
          <button 
            onClick={() => { logout(); router.push('/admin/login'); }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-colors cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm font-semibold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area - Add margin-left on desktop to make room for fixed sidebar */}
      <div className="flex-1 flex flex-col lg:ml-64 min-w-0">
        
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-cream-dark px-4 md:px-8 h-20 flex justify-between items-center sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-cream text-maroon transition-colors cursor-pointer lg:hidden"
              aria-label="Open Sidebar"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h2 className="text-lg font-serif font-semibold text-maroon hidden sm:block">Admin Control Center</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-ink">{user.name}</p>
              <p className="text-xs text-ink/50">Administrator</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-maroon text-gold flex items-center justify-center font-bold text-lg border-2 border-gold/30 shadow-sm">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8 flex-1 overflow-x-hidden">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}