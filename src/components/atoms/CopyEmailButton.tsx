"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="brutal-interactive inline-flex items-center gap-2 bg-[var(--surface)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)] cursor-pointer"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 ${copied ? "bg-emerald-500" : "bg-[var(--accent-bright)]"}`}
      />
      {copied ? "¡COPIADO AL PORTAPAPELES!" : "COPIAR CORREO"}
    </button>
  );
}
