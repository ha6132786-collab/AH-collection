"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, User, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

// Order Interface (Backend model ke mutabiq)
interface Order {
  _id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;
  const { token } = useAuth();

  const [order, setOrder] = useState<Order | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Modal State
  const [modal, setModal] = useState({ 
    isOpen: false, 
    title: "", 
    message: "", 
    type: "info" as "success" | "error" | "info" 
  });

  // Fetch Order from Backend
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        
        if (data.success) {
          setOrder(data.data);
          setStatus(data.data.status);
        } else {
          setModal({ isOpen: true, title: "Error", message: "Order not found.", type: "error" });
        }
      } catch (error) {
        console.error("Failed to fetch order", error);
      } finally {
        setLoading(false);
      }
    };

    if (orderId && token) fetchOrder();
  }, [orderId, token]);

  const handleUpdateStatus = async () => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();

      if (data.success) {
        setModal({
          isOpen: true,
          title: "Success",
          message: "Order status updated successfully!",
          type: "success",
        });
        setTimeout(() => {
          router.push("/admin/orders");
        }, 1500);
      } else {
        setModal({ isOpen: true, title: "Error", message: data.message || "Failed to update status.", type: "error" });
      }
    } catch (error) {
      setModal({ isOpen: true, title: "Error", message: "Something went wrong.", type: "error" });
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-lg font-serif text-maroon">Loading Order...</div>;
  if (!order) return <div className="p-10 text-center text-red-500 text-lg">Order Not Found!</div>;

  // Address format karne ke liye helper
  const formattedAddress = `${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}, ${order.shippingAddress.country}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/orders" className="text-ink/50 hover:text-maroon transition-colors cursor-pointer">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h2 className="text-2xl font-bold text-maroon font-sans">
          Order Details: <span className="font-bold text-maroon">#{order._id.slice(-6).toUpperCase()}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Customer Info */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-cream-dark space-y-4 h-fit">
          <h3 className="font-bold text-maroon border-b border-cream-dark pb-2">Customer Info</h3>
          <p className="flex items-center gap-2 text-sm text-ink/80"><User className="h-4 w-4 text-maroon" /> {order.customerName}</p>
          <p className="flex items-center gap-2 text-sm text-ink/80"><Phone className="h-4 w-4 text-maroon" /> {order.customerPhone}</p>
          <p className="flex items-center gap-2 text-sm text-ink/80"><Mail className="h-4 w-4 text-maroon" /> {order.customerEmail}</p>
          <p className="flex items-start gap-2 text-sm text-ink/80"><MapPin className="h-4 w-4 text-maroon shrink-0 mt-0.5" /> {formattedAddress}</p>
        </div>

        {/* Order Items & Status */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream-dark">
            <h3 className="font-bold text-maroon border-b border-cream-dark pb-2 mb-4">Order Items</h3>
            <div className="space-y-4">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="relative w-12 h-16 rounded overflow-hidden bg-cream shrink-0">
                    <Image 
                      src={item.image || "/placeholder.jpg"} 
                      alt={item.name} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-ink text-sm">{item.name}</p>
                    <p className="text-xs text-ink/60">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-maroon">Rs {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-cream-dark mt-4 pt-4 flex justify-between font-bold text-lg">
              <span className="text-maroon">Total</span>
              <span className="text-maroon">Rs {order.totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream-dark">
            <h3 className="font-bold text-maroon border-b border-cream-dark pb-2 mb-4">Update Status</h3>
            <div className="flex gap-4 items-center">
              <select 
                value={status} 
                onChange={(e) => setStatus(e.target.value)}
                className="border border-cream-dark rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-maroon outline-none flex-1 bg-cream/50 capitalize"
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <button 
                onClick={handleUpdateStatus} 
                disabled={isUpdating}
                className="bg-maroon text-white px-6 py-2 rounded-md hover:bg-maroon-dark flex items-center gap-2 text-sm font-semibold cursor-pointer disabled:opacity-70"
              >
                <Save className="h-4 w-4" /> {isUpdating ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Modal */}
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