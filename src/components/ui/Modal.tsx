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
  showCancel?: boolean;
}

export default function Modal({
  isOpen, onClose, title, message, type = "info", onConfirm,
  confirmText = "OK", cancelText = "Cancel", showCancel = false,
}: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-sm rounded-2xl bg-white p-6 text-center">
        <h3 className={`font-serif text-xl font-bold ${type === "error" ? "text-red-600" : "text-black"}`}>{title}</h3>
        <p className="mt-2 text-sm text-neutral-600">{message}</p>
        <div className="mt-6 flex gap-3">
          {(showCancel || type === "confirm") && (
            <button onClick={onClose} className="h-12 flex-1 cursor-pointer rounded-full border border-neutral-300 font-semibold hover:border-black">
              {cancelText}
            </button>
          )}
          <button
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
            className={`h-12 flex-1 cursor-pointer rounded-full font-semibold text-white ${
              type === "error" ? "bg-red-600 hover:bg-red-700" : "bg-black hover:bg-neutral-800"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}