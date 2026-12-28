"use client";

import { useEffect, useState } from "react";
import { DollarSign, ShoppingBag, Users, Package, ArrowUpRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!token) return;

      try {
        const ordersRes = await fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
        const productsRes = await fetch("/api/products", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
        const customersRes = await fetch("/api/customers", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });

        let orders = [], products = [], customers = [];

        if (ordersRes.ok) { const data = await ordersRes.json(); orders = data.data || data; }
        if (productsRes.ok) { const data = await productsRes.json(); products = data.data || data; }
        if (customersRes.ok) { const data = await customersRes.json(); customers = data.data || data; }

        const totalSales = orders.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0);

        setStats({
          totalSales,
          totalOrders: orders.length,
          totalProducts: products.length,
          totalCustomers: customers.length,
        });

        const sortedOrders = [...orders].sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setRecentOrders(sortedOrders.slice(0, 5));

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, [token]);

  // CSV Report Generator
  const handleGenerateReport = () => {
    const escapeCSV = (val: any) => {
      if (val === null || val === undefined) return "";
      const str = String(val);
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows: string[][] = [];

    // Report Header
    rows.push(["AH Collection - Admin Report"]);
    rows.push(["Generated At", new Date().toLocaleString()]);
    rows.push([]);

    // Summary Stats
    rows.push(["Summary Statistics"]);
    rows.push(["Metric", "Value"]);
    rows.push(["Total Sales (Rs)", stats.totalSales.toString()]);
    rows.push(["Total Orders", stats.totalOrders.toString()]);
    rows.push(["Total Customers", stats.totalCustomers.toString()]);
    rows.push(["Total Products", stats.totalProducts.toString()]);
    rows.push([]);

    // Recent Orders
    rows.push(["Recent Orders"]);
    rows.push(["Order ID", "Customer", "Amount (Rs)", "Status", "Date"]);
    if (recentOrders.length === 0) {
      rows.push(["No orders yet", "", "", "", ""]);
    } else {
      recentOrders.forEach((order) => {
        rows.push([
          order._id?.slice(-6).toUpperCase() || "N/A",
          order.customerName || "N/A",
          (order.totalAmount || 0).toString(),
          order.status || "N/A",
          order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A",
        ]);
      });
    }

    const csvContent = rows.map((row) => row.map(escapeCSV).join(",")).join("\r\n");

    // BOM for Excel UTF-8 support (e.g. Rs / special chars)
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.setAttribute("download", `ah-collection-report-${timestamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const statCards = [
    { title: "Total Sales", value: `Rs ${stats.totalSales.toLocaleString()}`, icon: DollarSign },
    { title: "Total Orders", value: stats.totalOrders.toString(), icon: ShoppingBag },
    { title: "Total Customers", value: stats.totalCustomers.toString(), icon: Users },
    { title: "Total Products", value: stats.totalProducts.toString(), icon: Package },
  ];

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-maroon animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-maroon to-[#3d131d] text-white p-8 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-serif mb-2 text-gold">Welcome back, Admin!</h2>
          <p className="text-sm text-cream/80">Here is the real-time status of your store.</p>
        </div>
        <button
          onClick={handleGenerateReport}
          className="bg-gold text-maroon font-bold px-6 py-2.5 rounded-md hover:bg-gold-light transition-colors cursor-pointer text-sm tracking-wide"
        >
          Generate Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-cream-dark flex items-center justify-between">
              <div>
                <p className="text-sm text-ink/60 font-medium mb-1">{stat.title}</p>
                <h3 className="text-2xl font-sans font-bold text-maroon tracking-wide">{stat.value}</h3>
              </div>
              <div className="w-12 h-12 bg-maroon/5 text-maroon rounded-full flex items-center justify-center">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden">
          <div className="p-6 border-b border-cream-dark flex justify-between items-center">
            <h3 className="font-bold text-maroon">Recent Orders</h3>
            <Link href="/admin/orders" className="text-sm text-maroon hover:underline flex items-center gap-1 font-medium cursor-pointer">
              View All <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-ink/80">
              <thead className="bg-cream/50 text-maroon text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {recentOrders.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-8 text-center text-ink/50">No orders yet.</td></tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="px-6 py-4 font-sans font-bold text-maroon">{order._id?.slice(-6).toUpperCase() || "N/A"}</td>
                      <td className="px-6 py-4">{order.customerName}</td>
                      <td className="px-6 py-4 font-bold text-maroon">Rs {order.totalAmount?.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${order.status === "pending" ? "bg-yellow-100 text-yellow-700" : order.status === "delivered" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-cream-dark p-6 flex flex-col">
          <h3 className="font-bold text-maroon mb-4">Action Required</h3>
          <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold">
              {recentOrders.filter(o => o.status === "pending").length}
            </div>
            <div>
              <p className="font-semibold text-red-800 text-sm">Pending Orders</p>
              <p className="text-xs text-red-600 mt-1">Need to be dispatched.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}