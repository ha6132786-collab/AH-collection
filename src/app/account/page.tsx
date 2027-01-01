"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";
import { Field, buttonClass } from "@/components/account/AuthUI";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/utils";

const tabs = [
  { id: "orders", label: "My orders" },
  { id: "addresses", label: "Addresses" },
  { id: "wishlist", label: "Wishlist" },
  { id: "profile", label: "Profile" },
  { id: "password", label: "Password" },
];

const statusStyle = (status: string) => {
  if (status === "delivered") return "bg-black text-white";
  if (status === "cancelled") return "bg-red-50 text-red-600";
  if (status === "pending") return "border border-neutral-400";
  return "bg-neutral-200";
};

const renderAddress = (address: any) => {
  if (!address) return "N/A";
  if (typeof address === "string") return address;
  const parts = [address.street, address.city, address.state, address.postalCode, address.country].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "N/A";
};

function Empty({ text, cta }: { text: string; cta?: string }) {
  return (
    <div className="py-16 text-center">
      <p className="text-neutral-600">{text}</p>
      {cta && <Link href="/shop" className={`${buttonClass} mx-auto mt-6 max-w-56`}>{cta}</Link>}
    </div>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const { wishlist, removeFromWishlist, isLoading: wishlistLoading } = useWishlist();

  const [customer, setCustomer] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [customerAddress, setCustomerAddress] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("orders");
  const [isLoading, setIsLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const showModal = (title: string, message: string, type: "success" | "error") =>
    setModal({ isOpen: true, title, message, type });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentCustomer");
    if (!currentUser) {
      router.push("/account/login");
      return;
    }

    try {
      setCustomer(JSON.parse(currentUser));

      const fetchMyOrders = async () => {
        const token = localStorage.getItem("customerToken");
        if (!token) {
          setOrdersLoading(false);
          return;
        }
        try {
          const res = await fetch("/api/orders/my-orders", {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
          });
          const data = await res.json();
          if (data.success) {
            setOrders(data.data.orders || data.data);
            if (data.data.latestAddress) setCustomerAddress(data.data.latestAddress);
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
    logout();
    router.push("/account/login");
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwords.new !== passwords.confirm) {
      showModal("Error", "New passwords do not match!", "error");
      return;
    }
    if (passwords.new.length < 6) {
      showModal("Error", "New password must be at least 6 characters long.", "error");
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
        showModal("Success!", "Your password has been changed successfully.", "success");
        setPasswords({ current: "", new: "", confirm: "" });
      } else {
        showModal("Failed", data.message || "Could not change password.", "error");
      }
    } catch (error) {
      showModal("Error", "Something went wrong. Please try again.", "error");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container-page space-y-6 py-10">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-12" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!customer) return null;

  const displayPhone = customer.phone || (orders.length > 0 ? orders[0].customerPhone : "N/A");

  return (
    <div className="container-page min-h-screen py-8 md:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-3xl font-bold uppercase break-words">Hi, {customer.name}</h1>
        <button onClick={handleLogout} className="h-12 cursor-pointer rounded-full border border-neutral-300 px-8 font-semibold hover:border-black">
          Logout
        </button>
      </div>

      <div className="mt-8 flex gap-6 overflow-x-auto border-b border-neutral-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`-mb-px cursor-pointer whitespace-nowrap border-b-2 py-3 font-medium ${
              activeTab === tab.id ? "border-black" : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="py-8">
        {activeTab === "orders" &&
          (ordersLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
          ) : orders.length === 0 ? (
            <Empty text="You haven't placed any orders yet." cta="Start shopping" />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {orders.map((order, idx) => (
                <div key={order._id || order.id || idx} className="rounded-xl border border-neutral-200 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="break-all font-semibold">{order.id || order._id}</p>
                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-between text-sm">
                    <span className="text-neutral-500">
                      {new Date(order.date || order.createdAt).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                    <span className="font-bold">Rs {order.totalAmount?.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}

        {activeTab === "addresses" &&
          (customerAddress || customer.address ? (
            <div className="max-w-md rounded-xl border border-neutral-200 p-5">
              <p className="text-sm text-neutral-500">{customerAddress ? "From latest order" : "Default address"}</p>
              <p className="mt-2 font-semibold">{customer.name}</p>
              <p className="text-neutral-600">{renderAddress(customerAddress || customer.address)}</p>
              <p className="mt-2">{displayPhone}</p>
            </div>
          ) : (
            <Empty text="No saved address yet. It will appear after your first order." />
          ))}

        {activeTab === "wishlist" &&
          (wishlistLoading ? (
            <Skeleton className="h-64" />
          ) : wishlist.length === 0 ? (
            <Empty text="Your wishlist is empty." cta="Explore products" />
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {wishlist.map((item) => {
                const itemId = (item as any)._id || item.id;
                const href = `/products/${item.slug || itemId}`;
                return (
                  <div key={itemId}>
                    <Link href={href} className="relative block aspect-[3/4] bg-neutral-100">
                      {item.images?.[0] ? (
                        <Image src={item.images[0]} alt={item.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center bg-black p-4 text-center text-white">{item.name}</span>
                      )}
                    </Link>
                    <h3 className="mt-3 line-clamp-1 font-medium">{item.name}</h3>
                    <p className="font-bold">{formatPrice(item.price)}</p>
                    <button onClick={() => removeFromWishlist(itemId)} className="mt-1 cursor-pointer py-2 text-sm text-red-600 underline">
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          ))}

        {activeTab === "profile" && (
          <dl className="grid max-w-3xl gap-6 sm:grid-cols-2">
            {[
              ["Full name", customer.name || "N/A"],
              ["Email address", customer.email || "N/A"],
              ["Phone number", displayPhone],
              ["Address", renderAddress(customer.address)],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-neutral-200 pb-3">
                <dt className="text-sm text-neutral-500">{label}</dt>
                <dd className="mt-1 break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === "password" && (
          <form onSubmit={handlePasswordChange} className="max-w-md space-y-5">
            <Field label="Current password" required type="password" autoComplete="current-password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
            <Field label="New password" required type="password" autoComplete="new-password" toggle value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} />
            <Field label="Confirm new password" required type="password" autoComplete="new-password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
            <button type="submit" disabled={isUpdatingPassword} className={buttonClass}>
              {isUpdatingPassword ? "Updating..." : "Update password"}
            </button>
          </form>
        )}
      </div>

      <Modal isOpen={modal.isOpen} onClose={() => setModal({ ...modal, isOpen: false })} title={modal.title} message={modal.message} type={modal.type} />
    </div>
  );
}