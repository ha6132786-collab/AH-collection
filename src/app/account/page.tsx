"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { User, Heart, MapPin, LogOut, Package, Lock, Eye, EyeOff, ShoppingBag, Loader2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/utils";

export default function AccountPage() {
  const router = useRouter();
  const [customer, setCustomer] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [customerAddress, setCustomerAddress] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("orders");
  const [isLoading, setIsLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [showNewPass, setShowNewPass] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const { wishlist, removeFromWishlist } = useWishlist();

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentCustomer");
    
    if (!currentUser) {
      router.push("/account/login");
      return;
    }
    
    try {
      const user = JSON.parse(currentUser);
      setCustomer(user);

      const fetchMyOrders = async () => {
        const token = localStorage.getItem("customerToken");
        if (!token) return;
        
        try {
          const res = await fetch("/api/orders/my-orders", {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
          });
          
          const data = await res.json();
          
          if (data.success) {
            const fetchedOrders = data.data.orders || data.data;
            setOrders(fetchedOrders);
            if (data.data.latestAddress) {
              setCustomerAddress(data.data.latestAddress);
            }
          }
        } catch (error) {
          console.error("Failed to fetch orders", error);
        } finally {
          setOrdersLoading(false);
        }
      };

      fetchMyOrders();
    } catch (error) {
      localStorage.removeItem("currentCustomer");
      router.push("/account/login");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("currentCustomer");
    localStorage.removeItem("customerToken");
    router.push("/account/login");
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwords.new !== passwords.confirm) {
      setModal({ isOpen: true, title: "Error", message: "New passwords do not match!", type: "error" });
      return;
    }

    if (passwords.new.length < 6) {
      setModal({ isOpen: true, title: "Error", message: "New password must be at least 6 characters long.", type: "error" });
      return;
    }

    setIsUpdatingPassword(true);

    try {
      const token = localStorage.getItem("customerToken");
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ currentPassword: passwords.current, newPassword: passwords.new }),
      });

      const data = await res.json();

      if (data.success) {
        setModal({ isOpen: true, title: "Success!", message: "Your password has been changed successfully.", type: "success" });
        setPasswords({ current: "", new: "", confirm: "" });
      } else {
        setModal({ isOpen: true, title: "Failed", message: data.message || "Could not change password.", type: "error" });
      }
    } catch (error) {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center bg-cream">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-maroon animate-spin" />
          <p className="text-maroon font-medium">Loading Account...</p>
        </div>
      </div>
    );
  }

  if (!customer) return null;

  const renderAddress = (address: any) => {
    if (!address) return "N/A";
    if (typeof address === "string") return address;
    if (typeof address === "object") {
      const parts = [address.street, address.city, address.state, address.postalCode, address.country].filter(Boolean);
      return parts.length > 0 ? parts.join(", ") : "N/A";
    }
    return "N/A";
  };

  // Phone number nikalne ka logic (Customer -> Latest Order -> N/A)
  const displayPhone = customer.phone || (orders.length > 0 ? orders[0].customerPhone : "N/A");

  const menuItems = [
    { id: "orders", label: "My Orders", icon: Package },
    { id: "addresses", label: "My Addresses", icon: MapPin },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "profile", label: "Profile Info", icon: User },
    { id: "password", label: "Change Password", icon: Lock },
  ];

  return (
    <div className="bg-cream min-h-screen py-8 md:py-12">
      <div className="mx-auto w-[95%] max-w-[1600px]">
        
        <div className="bg-white rounded-2xl shadow-sm border border-cream-dark p-6 md:p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-maroon mb-1">Welcome back, {customer.name}!</h1>
            <p className="text-sm text-ink/60">Manage your orders, track shipments, and update your account details.</p>
          </div>
          <button onClick={handleLogout} className="w-full md:w-auto flex items-center justify-center gap-2 bg-cream/50 hover:bg-red-50 text-maroon hover:text-red-600 border border-cream-dark hover:border-red-200 px-5 py-2.5 rounded-lg transition-colors cursor-pointer text-sm font-semibold mt-2 md:mt-0">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-cream-dark overflow-hidden">
          
          <div className="flex flex-wrap border-b border-cream-dark bg-cream/20">
            {menuItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-4 text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  activeTab === tab.id ? "border-maroon text-maroon bg-white" : "border-transparent text-ink/60 hover:text-maroon hover:bg-cream/50"
                }`}
              >
                <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? "text-maroon" : "text-ink/40"}`} /> 
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6 md:p-10 min-h-[500px]">
            
            {activeTab === "orders" && (
              <div>
                <h2 className="text-2xl font-serif text-maroon mb-6 border-b border-cream-dark pb-3">My Orders</h2>
                {ordersLoading ? (
                  <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 text-maroon animate-spin" /></div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag className="h-16 w-16 text-cream-dark mx-auto mb-4" />
                    <p className="text-ink/60 text-lg">You haven't placed any orders yet.</p>
                    <Link href="/shop" className="mt-4 inline-block bg-maroon text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-maroon-dark transition-colors">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {orders.map((order, idx) => (
                      <div key={idx} className="border border-cream-dark rounded-xl p-4 sm:p-5 hover:shadow-md transition-shadow bg-cream/10 flex flex-col gap-3">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-cream-dark/50 pb-3">
                          <div>
                            <p className="text-[10px] sm:text-xs text-ink/50 uppercase tracking-wider font-semibold mb-0.5">Order ID</p>
                            <p className="font-bold text-maroon text-sm sm:text-base font-sans break-all">{order.id || order._id}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                            order.status === "pending" ? "bg-yellow-100 text-yellow-700" : 
                            order.status === "delivered" ? "bg-green-100 text-green-700" : 
                            "bg-blue-100 text-blue-700"
                          }`}>{order.status}</span>
                        </div>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[10px] sm:text-xs text-ink/50 uppercase tracking-wider font-semibold mb-0.5">Date</p>
                            <p className="text-xs sm:text-sm font-medium text-ink">{new Date(order.date || order.createdAt).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] sm:text-xs text-ink/50 uppercase tracking-wider font-semibold mb-0.5">Total</p>
                            <p className="font-bold text-maroon text-base sm:text-lg">Rs {order.totalAmount?.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "profile" && (
              <div>
                <h2 className="text-2xl font-serif text-maroon mb-6 border-b border-cream-dark pb-3">Profile Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Full Name</label>
                    <input type="text" value={customer.name || "N/A"} readOnly className="w-full border border-cream-dark bg-cream/20 rounded-lg px-4 py-3 text-ink cursor-not-allowed outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Email Address</label>
                    <input type="email" value={customer.email || "N/A"} readOnly className="w-full border border-cream-dark bg-cream/20 rounded-lg px-4 py-3 text-ink cursor-not-allowed outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Phone Number</label>
                    <input type="tel" value={displayPhone} readOnly className="w-full border border-cream-dark bg-cream/20 rounded-lg px-4 py-3 text-ink cursor-not-allowed outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Address</label>
                    <input type="text" value={renderAddress(customer.address)} readOnly className="w-full border border-cream-dark bg-cream/20 rounded-lg px-4 py-3 text-ink cursor-not-allowed outline-none" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <h2 className="text-2xl font-serif text-maroon mb-6 border-b border-cream-dark pb-3">My Addresses</h2>
                {(customerAddress || customer.address) ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-cream-dark rounded-xl p-5 bg-cream/20 relative">
                      <span className="absolute top-4 right-4 bg-maroon/10 text-maroon text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {customerAddress ? "Latest Order" : "Default"}
                      </span>
                      <p className="font-bold text-ink mb-2">{customer.name}</p>
                      <p className="text-sm text-ink/70 mb-1 flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-maroon mt-0.5 shrink-0"/> 
                        {customerAddress ? renderAddress(customerAddress) : renderAddress(customer.address)}
                      </p>
                      <p className="text-sm text-ink/70 mt-3 font-medium">
                        {displayPhone}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <MapPin className="h-12 w-12 text-cream-dark mx-auto mb-3" />
                    <p className="text-ink/60">No saved address found. Your address will appear here after you place your first order.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <h2 className="text-2xl font-serif text-maroon mb-6 border-b border-cream-dark pb-3">My Wishlist</h2>
                {wishlist.length === 0 ? (
                  <div className="text-center py-16">
                    <Heart className="h-16 w-16 text-cream-dark mx-auto mb-4" />
                    <p className="text-ink/60 text-lg">Your wishlist is empty.</p>
                    <Link href="/shop" className="mt-4 inline-block bg-maroon text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-maroon-dark transition-colors">Explore Products</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {wishlist.map((item) => {
                      const itemId = item.id || (item as any)._id;
                      const itemSlug = item.slug || itemId;
                      return (
                        <div key={itemId} className="bg-white rounded-xl border border-cream-dark overflow-hidden group flex flex-col">
                          <Link href={`/products/${itemSlug}`} className="block relative aspect-[3/4] bg-cream">
                            <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                          </Link>
                          <div className="p-4 flex flex-col flex-1">
                            <h3 className="font-semibold text-maroon text-sm line-clamp-1">{item.name}</h3>
                            <p className="text-sm font-bold text-maroon mt-1">{formatPrice(item.price)}</p>
                            <div className="flex gap-2 mt-auto pt-3">
                              <Link href={`/products/${itemSlug}`} className="flex-1 text-center bg-maroon text-white text-xs font-bold py-2 rounded hover:bg-maroon-dark transition-colors">View</Link>
                              <button onClick={() => removeFromWishlist(itemId)} className="text-red-500 hover:text-red-700 text-xs px-3 border border-red-200 rounded">Remove</button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === "password" && (
              <div>
                <h2 className="text-2xl font-serif text-maroon mb-6 border-b border-cream-dark pb-3">Change Password</h2>
                <form onSubmit={handlePasswordChange} className="space-y-5 max-w-lg">
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Current Password</label>
                    <input required type="password" value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} className="w-full border border-cream-dark rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">New Password</label>
                    <div className="relative">
                      <input required type={showNewPass ? "text" : "password"} value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} className="w-full border border-cream-dark rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none pr-10" />
                      <button type="button" onClick={() => setShowNewPass(!showNewPass)} className="absolute right-3 top-3.5 text-ink/40 hover:text-maroon cursor-pointer">
                        {showNewPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink/60 uppercase tracking-wider mb-1.5">Confirm New Password</label>
                    <input required type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} className="w-full border border-cream-dark rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-maroon outline-none" />
                  </div>
                  <button type="submit" disabled={isUpdatingPassword} className="bg-maroon text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-maroon-dark transition-colors cursor-pointer mt-2 w-full sm:w-auto disabled:opacity-70 flex items-center justify-center gap-2">
                    {isUpdatingPassword ? <><Loader2 className="h-4 w-4 animate-spin" /> Updating...</> : "Update Password"}
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
}