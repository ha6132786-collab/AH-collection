"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";

export default function AdminContactsPage() {
  const { token } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      if (!token) return;
      try {
        const res = await fetch("/api/admin/contacts", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success) setMessages(data.data);
        else setError(data.message || "Could not load messages.");
      } catch {
        setError("Could not load messages.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMessages();
  }, [token]);

  const handleMarkAsRead = async (messageId: string) => {
    setUpdatingId(messageId);
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ messageId }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.map((m) => (m._id === messageId ? { ...m, isRead: true } : m)));
      } else {
        setError(data.message || "Could not update message.");
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-bold uppercase">Messages</h1>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      ) : messages.length === 0 ? (
        <p className="py-16 text-center text-neutral-500">No contact messages yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {messages.map((msg) => (
            <div key={msg._id} className={`rounded-xl border bg-white p-5 ${msg.isRead ? "border-neutral-200" : "border-black"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{msg.firstName} {msg.lastName}</p>
                  <p className="text-sm text-neutral-500">
                    {new Date(msg.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${msg.isRead ? "bg-neutral-200" : "bg-black text-white"}`}>
                  {msg.isRead ? "Read" : "New"}
                </span>
              </div>
              <div className="mt-3 space-y-1 text-sm">
                <a href={`tel:${msg.phone}`} className="block underline">{msg.phone}</a>
                <a href={`mailto:${msg.email}`} className="block break-all underline">{msg.email}</a>
              </div>
              <p className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-neutral-100 p-3 text-sm">{msg.message}</p>
              {!msg.isRead && (
                <button
                  onClick={() => handleMarkAsRead(msg._id)}
                  disabled={updatingId === msg._id}
                  className="mt-4 h-12 w-full cursor-pointer rounded-full border border-black font-semibold hover:bg-black hover:text-white disabled:opacity-50"
                >
                  {updatingId === msg._id ? "Updating..." : "Mark as read"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={error !== ""} onClose={() => setError("")} title="Error" message={error} type="error" />
    </div>
  );
}