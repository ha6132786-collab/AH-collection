"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, User, CheckCircle, Clock, Loader2, MessageSquare } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/ui/Modal";

export default function AdminContactsPage() {
  const { token } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const fetchMessages = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/admin/contacts", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const data = await res.json();
      if (data.success) {
        setMessages(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch messages", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [token]);

  const handleMarkAsRead = async (messageId: string) => {
    setUpdatingId(messageId);
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ messageId }),
      });
      const data = await res.json();
      if (data.success) {
        // Update local state
        setMessages((prev) =>
          prev.map((msg) => (msg._id === messageId ? { ...msg, isRead: true } : msg))
        );
        setModal({
          isOpen: true,
          title: "Marked as Read",
          message: "Message has been marked as read.",
          type: "success",
        });
      } else {
        setModal({
          isOpen: true,
          title: "Failed",
          message: data.message || "Could not update message.",
          type: "error",
        });
      }
    } catch (error) {
      setModal({
        isOpen: true,
        title: "Error",
        message: "Something went wrong.",
        type: "error",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-maroon animate-spin" />
          <p className="text-maroon font-medium">Loading Messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-maroon">Contact Messages</h2>
        <div className="text-sm text-ink/60 bg-white px-4 py-2 rounded-lg border border-cream-dark flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-maroon" /> 
          Total: {messages.length}
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-cream-dark">
          <MessageSquare className="h-12 w-12 text-cream-dark mx-auto mb-3" />
          <p className="text-ink/50">No contact messages yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {messages.map((msg) => (
            <div 
              key={msg._id} 
              className={`bg-white rounded-xl border p-5 transition-all ${
                msg.isRead ? "border-cream-dark opacity-80" : "border-maroon/30 shadow-md"
              }`}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-3 pb-3 border-b border-cream-dark/50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${msg.isRead ? "bg-cream text-ink/40" : "bg-maroon/10 text-maroon"}`}>
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-ink">{msg.firstName} {msg.lastName}</p>
                    <p className="text-xs text-ink/50 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> 
                      {new Date(msg.createdAt).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                {!msg.isRead ? (
                  <span className="bg-maroon text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">New</span>
                ) : (
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase flex items-center gap-1"><CheckCircle className="h-3 w-3"/> Read</span>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-1 mb-3">
                <p className="text-xs text-ink/70 flex items-center gap-2"><Phone className="h-3 w-3 text-maroon" /> {msg.phone}</p>
                <p className="text-xs text-ink/70 flex items-center gap-2"><Mail className="h-3 w-3 text-maroon" /> {msg.email}</p>
              </div>

              {/* Message */}
              <div className="bg-cream/30 p-3 rounded-lg text-sm text-ink/80 italic mb-4">
                "{msg.message}"
              </div>

              {/* Action */}
              {!msg.isRead && (
                <button
                  onClick={() => handleMarkAsRead(msg._id)}
                  disabled={updatingId === msg._id}
                  className="w-full bg-cream hover:bg-maroon hover:text-white text-maroon text-xs font-bold uppercase tracking-wider py-2 rounded-md transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {updatingId === msg._id ? <Loader2 className="h-4 w-4 animate-spin" /> : "Mark as Read"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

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