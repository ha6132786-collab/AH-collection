"use client";

import { InputHTMLAttributes, ReactNode, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export const buttonClass =
  "flex h-14 w-full items-center justify-center rounded-full bg-black px-8 font-semibold text-white transition-colors hover:bg-neutral-800 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

export const errorClass =
  "mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600";

export function AuthShell({
  title,
  subtitle,
  aside,
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  aside?: { title: string; points: string[] };
  children: ReactNode;
}) {
  return (
    <div className={aside ? "lg:grid lg:min-h-[80vh] lg:grid-cols-2" : ""}>
      {aside && (
        <div className="relative hidden bg-black text-white lg:flex lg:items-end">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50 grayscale"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600&auto=format&fit=crop')" }}
          />
          <div className="relative p-12">
            <h2 className="mb-6 font-serif text-5xl font-bold uppercase">{aside.title}</h2>
            <ul className="space-y-2 text-lg">
              {aside.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div className="container-page flex items-center justify-center py-12 md:py-20">
        <div className="w-full max-w-md">
          <h1 className="font-serif text-3xl font-bold uppercase sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-neutral-600">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Field({
  label,
  toggle = false,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; toggle?: boolean }) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={toggle && visible ? "text" : type}
          className={`h-12 w-full rounded-lg border border-neutral-300 px-4 text-base outline-none focus:border-black focus:ring-1 focus:ring-black ${toggle ? "pr-12" : ""}`}
          {...props}
        />
        {toggle && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-0 top-0 flex h-12 w-12 cursor-pointer items-center justify-center text-neutral-500 hover:text-black"
          >
            {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
    </div>
  );
}