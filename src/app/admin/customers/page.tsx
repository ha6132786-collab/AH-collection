"use client";

import { useEffect, useState } from "react";
import { User, Phone, Mail, MapPin, Loader2, Users, Ban, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function AdminCustomersPage() {
  const { token } = useAuth();
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
    onConfirm: undefined as (() => void) | undefined,
    showCancel: false,
  });

  const renderAddress = (address: any) => {
    if (!address) return "No address saved";
    if (typeof address === "string") return address;
    if (typeof address === "object") {
      const parts = [address.street, address.city, address.state, address.postalCode, address.country].filter(Boolean);
      return parts.length > 0 ? parts.join(", ") : "No address saved";
    }
    return "No address saved";
  };

  useEffect(() => {
    const fetchCustomers = async () => {
      if (!token) return;

      try {
        const customersRes = await fetch("/api/customers", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const ordersRes = await fetch("/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });

        const customersData = await customersRes.json();
        const ordersData = await ordersRes.json();

        if (customersData.success) {
          let customersList = customersData.data;
          let ordersList = ordersData.success ? (ordersData.data || ordersData) : [];

          const enrichedCustomers = customersList.map((customer: any) => {
            let phone = customer.phone;
            if (!phone || phone === "N/A" || phone === "") {
              const customerOrder = ordersList.find(
                (order: any) => order.customerEmail === customer.email
              );
              if (customerOrder) phone = customerOrder.customerPhone;
            }
            return { ...customer, phone: phone || "N/A" };
          });

          setCustomers(enrichedCustomers);
        } else {
          setError(customersData.message || "Failed to load customers");
        }
      } catch (err) {
        console.error("Error fetching customers:", err);
        setError("Something went wrong while fetching customers.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCustomers();
  }, [token]);

  const handleBlockToggle = (customer: any) => {
    const isCurrentlyBlocked = customer.isBlocked === true;
    const customerId = customer._id || customer.id;

    setModal({
      isOpen: true,
      title: isCurrentlyBlocked ? "Unblock Customer?" : "Block Customer?",
      message: isCurrentlyBlocked
        ? `Are you sure you want to unblock ${customer.name}? They will be able to login again.`
        : `Are you sure you want to block ${customer.name}? They will not be able to login.`,
      type: isCurrentlyBlocked ? "info" : "error",
      showCancel: true,
      onConfirm: async () => {
        setUpdatingId(customerId);
        try {
          const res = await fetch(`/api/customers/${customerId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ isBlocked: !isCurrentlyBlocked }),
          });

          const data = await res.json();

          if (res.ok && data.success) {
            setCustomers((prev) =>
              prev.map((c) =>
                (c._id || c.id) === customerId
                  ? { ...c, isBlocked: !isCurrentlyBlocked }
                  : c
              )
            );
            setModal({
              isOpen: true,
              title: "Success!",
              message: `Customer ${!isCurrentlyBlocked ? "blocked" : "unblocked"} successfully.`,
              type: "success",
              showCancel: false,
              onConfirm: undefined,
            });
          } else {
            setModal({
              isOpen: true,
              title: "Failed",
              message: data.message || "Could not update status.",
              type: "error",
              showCancel: false,
              onConfirm: undefined,
            });
          }
        } catch (err) {
          setModal({
            isOpen: true,
            title: "Error",
            message: "Something went wrong.",
            type: "error",
            showCancel: false,
            onConfirm: undefined,
          });
        } finally {
          setUpdatingId(null);
        }
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-maroon animate-spin" />
          <p className="text-maroon font-medium">Loading Customers...</p>
        </div>
      </div>
    );
  }

  if (error) return <div className="text-center py-10 text-red-500 font-medium">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-maroon">Customer Management</h2>
        <div className="text-sm text-ink/60 bg-white px-4 py-2 rounded-lg border border-cream-dark flex items-center gap-2">
          <Users className="h-4 w-4 text-maroon" /> 
          Total: {customers.length}
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden">
        <table className="w-full text-left text-sm text-ink/80">
          <thead className="bg-cream/50 text-maroon text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Customer Name</th>
              <th className="px-6 py-4">Contact Info</th>
              <th className="px-6 py-4">Address</th>
              <th className="px-6 py-4 text-center">Orders</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-dark">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-ink/50">
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map((customer, idx) => {
                const customerId = customer._id || customer.id;
                const isBlocked = customer.isBlocked === true;

                return (
                  <tr key={customerId || idx} className={`hover:bg-cream/30 transition-colors ${isBlocked ? 'bg-red-50/30' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isBlocked ? 'bg-red-100 text-red-600' : 'bg-maroon/10 text-maroon'}`}>
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-semibold text-ink flex items-center gap-2">
                            {customer.name}
                            {isBlocked && <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded uppercase">Blocked</span>}
                          </span>
                          <span className="text-xs text-ink/50">Joined: {new Date(customer.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-2 text-xs text-ink/70"><Phone className="h-3 w-3 text-maroon" /> {customer.phone}</span>
                        <span className="flex items-center gap-2 text-xs text-ink/70"><Mail className="h-3 w-3 text-maroon" /> {customer.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2 max-w-xs">
                        <MapPin className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
                        <span className="text-xs text-ink/70 leading-relaxed">{renderAddress(customer.address)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block bg-maroon/10 text-maroon font-bold text-xs px-3 py-1 rounded-full">{customer.totalOrders}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleBlockToggle(customer)}
                        disabled={updatingId === customerId}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                          isBlocked
                            ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                            : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                        }`}
                      >
                        {updatingId === customerId ? <Loader2 className="h-3 w-3 animate-spin" /> : isBlocked ? <><CheckCircle className="h-3 w-3" /> Unblock</> : <><Ban className="h-3 w-3" /> Block</>}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="block md:hidden space-y-4">
        {customers.map((customer, idx) => {
          const customerId = customer._id || customer.id;
          const isBlocked = customer.isBlocked === true;

          return (
            <div key={customerId || idx} className={`bg-white rounded-xl border p-4 shadow-sm ${isBlocked ? 'border-red-300' : 'border-cream-dark'}`}>
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-cream-dark/50">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${isBlocked ? 'bg-red-100 text-red-600' : 'bg-maroon/10 text-maroon'}`}>
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-ink text-base flex items-center gap-2">
                    {customer.name}
                    {isBlocked && <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded uppercase">Blocked</span>}
                  </h3>
                  <p className="text-xs text-ink/50">Joined: {new Date(customer.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="ml-auto inline-block bg-maroon/10 text-maroon font-bold text-xs px-3 py-1 rounded-full">{customer.totalOrders}</span>
              </div>
              <div className="space-y-2 text-sm mb-4">
                <p className="flex items-center gap-2 text-ink/70"><Phone className="h-4 w-4 text-maroon shrink-0" /> {customer.phone}</p>
                <p className="flex items-center gap-2 text-ink/70 break-all"><Mail className="h-4 w-4 text-maroon shrink-0" /> {customer.email}</p>
                <p className="flex items-start gap-2 text-ink/70"><MapPin className="h-4 w-4 text-maroon shrink-0 mt-0.5" /> <span className="leading-relaxed">{renderAddress(customer.address)}</span></p>
              </div>
              <button
                onClick={() => handleBlockToggle(customer)}
                disabled={updatingId === customerId}
                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                  isBlocked
                    ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                    : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                }`}
              >
                {updatingId === customerId ? <Loader2 className="h-3 w-3 animate-spin" /> : isBlocked ? <><CheckCircle className="h-3 w-3" /> Unblock Customer</> : <><Ban className="h-3 w-3" /> Block Customer</>}
              </button>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onConfirm={modal.onConfirm}
        showCancel={modal.showCancel}
      />
    </div>
  );
}