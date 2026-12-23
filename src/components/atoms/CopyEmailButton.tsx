"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="brutal-interactive inline-flex items-center gap-2 bg-[var(--surface)] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)] sm:text-sm cursor-pointer select-none"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 transition-colors ${
          copied ? "bg-emerald-500" : "bg-[var(--accent-bright)]"
        }`}
      />
      <span>{copied ? "¡CORREO COPIADO!" : "COPIAR CORREO"}</span>
    </button>
  );
}
