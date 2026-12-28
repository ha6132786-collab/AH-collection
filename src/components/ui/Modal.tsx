"use client";

import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: "success" | "error" | "info" | "confirm";
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean; // <-- Ye add kiya
}

export default function Modal({
  isOpen,
  onClose,
  title,
  message,
  type = "info",
  onConfirm,
  confirmText = "OK",
  cancelText = "Cancel",
  showCancel = false,
}: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const colors = {
    success: "text-green-600",
    error: "text-red-600",
    info: "text-blue-600",
    confirm: "text-amber-600",
  };

  const icons = {
    success: "✓",
    error: "✕",
    info: "ℹ",
    confirm: "?",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-md transform overflow-hidden rounded-xl bg-white p-6 shadow-2xl transition-all sm:p-8">
        
        {/* Icon */}
        <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 border ${colors[type]}`}>
          <span className="text-3xl font-bold">{icons[type]}</span>
        </div>

        {/* Content */}
        <div className="mt-4 text-center">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <p className="mt-2 text-sm text-gray-500">{message}</p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-3">
          {(showCancel || type === "confirm") && (
            <button
              onClick={onClose}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none cursor-pointer"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={() => {
              if (onConfirm) onConfirm();
              onClose(); // <-- Modal close karein
            }}
            className={`rounded-lg px-6 py-2 text-sm font-medium text-white focus:outline-none cursor-pointer ${
              type === "error" ? "bg-red-600 hover:bg-red-700" :
              type === "success" ? "bg-green-600 hover:bg-green-700" :
              type === "confirm" ? "bg-amber-600 hover:bg-amber-700" :
              "bg-gray-900 hover:bg-gray-800"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}