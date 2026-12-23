"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

interface CvDownloadMenuProps {
  variant?: "header" | "hero";
}

export function CvDownloadMenu({ variant = "header" }: CvDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const isHero = variant === "hero";

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Descargar CV en español o inglés"
        className={`brutal-interactive inline-flex items-center justify-center gap-2 bg-[var(--ink)] font-mono font-bold uppercase tracking-wider text-[var(--paper)] cursor-pointer select-none ${
          isHero
            ? "px-6 py-3.5 text-sm sm:text-base"
            : "h-9 px-3.5 text-xs"
        }`}
      >
        <span>{isHero ? "Descargar CV (ES / EN)" : "CV"}</span>
        <span
          aria-hidden="true"
          className="text-[var(--accent-bright)]"
        >
          {open ? "×" : "▾"}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Seleccionar idioma del currículum"
          className={`brutal-box animate-popover absolute top-[calc(100%+8px)] z-50 w-60 overflow-hidden bg-[var(--surface)] ${
            isHero ? "left-0 origin-top-left" : "right-0 origin-top-right"
          }`}
        >
          <div className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
            Elige el idioma · PDF
          </div>
          <a
            role="menuitem"
            href={PROFILE.cvUrls.es}
            download
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-2 border-b border-[var(--line-soft)] px-3.5 py-3 font-mono text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <span>CV en Español</span>
            <span className="shrink-0 opacity-85" aria-hidden="true">
              ES ↓
            </span>
          </a>
          <a
            role="menuitem"
            href={PROFILE.cvUrls.en}
            download
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-2 px-3.5 py-3 font-mono text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--blueprint)] hover:text-white"
          >
            <span>CV en Inglés</span>
            <span className="shrink-0 opacity-85" aria-hidden="true">
              EN ↓
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
