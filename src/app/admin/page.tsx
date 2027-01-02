"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Skeleton from "@/components/ui/Skeleton";
import { downloadReport } from "@/lib/report";

const statusStyle = (status: string) => {
  if (status === "delivered") return "bg-black text-white";
  if (status === "cancelled") return "bg-red-50 text-red-600";
  if (status === "pending") return "border border-neutral-400";
  return "bg-neutral-200";
};

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, totalProducts: 0, totalCustomers: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!token) return;

      try {
        const options: RequestInit = { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" };
        const ordersRes = await fetch("/api/orders", options);
        const productsRes = await fetch("/api/products", options);
        const customersRes = await fetch("/api/customers", options);

        let orders: any[] = [], products: any[] = [], customers: any[] = [];
        if (ordersRes.ok) { const data = await ordersRes.json(); orders = data.data || data; }
        if (productsRes.ok) { const data = await productsRes.json(); products = data.data || data; }
        if (customersRes.ok) { const data = await customersRes.json(); customers = data.data || data; }

        setStats({
          totalSales: orders.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0),
          totalOrders: orders.length,
          totalProducts: products.length,
          totalCustomers: customers.length,
        });
        setPendingCount(orders.filter((o) => o.status === "pending").length);

        const sorted = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setRecentOrders(sorted.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, [token]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-56" />
        <Skeleton className="h-28" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const statCards = [
    ["Total sales", `Rs ${stats.totalSales.toLocaleString()}`],
    ["Total orders", stats.totalOrders],
    ["Total customers", stats.totalCustomers],
    ["Total products", stats.totalProducts],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-3xl font-bold uppercase">Dashboard</h1>
        <button
          onClick={() => downloadReport({ stats, pendingCount, recentOrders }).catch(console.error)}
          className="h-12 cursor-pointer rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800"
        >
          Generate report
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map(([title, value]) => (
          <div key={title} className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="text-sm text-neutral-500">{title}</p>
            <p className="mt-2 break-words text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-5">
        <p className="font-semibold">
          Pending orders: <span className={pendingCount > 0 ? "text-red-600" : ""}>{pendingCount}</span>
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="flex items-center justify-between p-5">
          <h2 className="font-bold">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm underline">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-neutral-100 text-neutral-600">
              <tr>
                {["Order ID", "Customer", "Amount", "Status"].map((h) => (
                  <th key={h} className="px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {recentOrders.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-neutral-500">No orders yet.</td></tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-5 py-4 font-bold">{order._id?.slice(-6).toUpperCase() || "N/A"}</td>
                    <td className="px-5 py-4">{order.customerName}</td>
                    <td className="px-5 py-4">Rs {order.totalAmount?.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(order.status)}`}>{order.status}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}