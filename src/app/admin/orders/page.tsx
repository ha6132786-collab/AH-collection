"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, CheckCircle, Clock, XCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminOrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      try {
        const res = await fetch("/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success) setOrders(data.data);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "delivered": return "bg-green-100 text-green-700";
      case "shipped": return "bg-blue-100 text-blue-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-maroon animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-maroon">Order Management</h2>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden">
        <table className="w-full text-left text-sm text-ink/80">
          <thead className="bg-cream/50 text-maroon text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-dark">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-ink/50">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td className="px-6 py-4 font-medium text-maroon">#{order._id?.slice(-6).toUpperCase()}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-ink">{order.customerName}</div>
                    <div className="text-xs text-ink/60">{order.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-bold text-maroon">Rs {order.totalAmount?.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/admin/orders/${order._id}`} className="inline-flex text-maroon hover:text-maroon-dark p-1 cursor-pointer">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="block md:hidden space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-xl border border-cream-dark p-4 shadow-sm">
            <div className="flex justify-between items-start mb-2 border-b border-cream-dark/50 pb-2">
              <div>
                <p className="text-[10px] text-ink/50 uppercase font-bold">Order ID</p>
                <p className="font-bold text-maroon text-sm">#{order._id?.slice(-6).toUpperCase()}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <div className="space-y-1 mb-3">
              <p className="text-sm font-semibold text-ink">{order.customerName}</p>
              <p className="text-xs text-ink/60">{order.customerPhone}</p>
              <p className="text-xs text-ink/60">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-cream-dark/50">
              <p className="font-bold text-maroon">Rs {order.totalAmount?.toLocaleString()}</p>
              <Link href={`/admin/orders/${order._id}`} className="text-maroon p-1 cursor-pointer">
                <Eye className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}