"use client";

import { useState } from "react";
import Link from "next/link";
import { BrutalButton } from "@/components/atoms/BrutalButton";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { code: "01", label: "Work", href: "/#work" },
  { code: "02", label: "Proceso", href: "/#proceso" },
  { code: "03", label: "Trayectoria", href: "/#trayectoria" },
  { code: "04", label: "Stack", href: "/#herramientas" },
  { code: "05", label: "Contacto", href: "/#contacto" },
] as const;

export function BrutalHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-[var(--ink)] sm:text-lg"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center border-[1.5px] border-[var(--line)] bg-[var(--accent)] font-mono text-xs font-extrabold text-white">
            JO
          </span>
          <span>JEAN ORTIZ</span>
          <span className="hidden font-mono text-xs font-medium text-[var(--ink-muted)] sm:inline">
            / {PROFILE.handle}
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group inline-flex items-center gap-1.5 border border-transparent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--line)] hover:bg-[var(--surface)]"
            >
              <span className="text-[var(--accent)]">{item.code}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden sm:block">
            <BrutalButton href={PROFILE.cvUrl} download variant="ink" size="sm">
              CV ↓
            </BrutalButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="brutal-interactive inline-flex h-9 items-center bg-[var(--surface)] px-3 font-mono text-xs font-bold uppercase text-[var(--ink)] lg:hidden cursor-pointer"
          >
            {open ? "CERRAR ×" : "MENÚ ≡"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navegación móvil"
          className="border-t-[1.5px] border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden"
        >
          <ul className="divide-y divide-[var(--line-soft)]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3 font-mono text-sm font-bold uppercase text-[var(--ink)]"
                >
                  <span>
                    <span className="mr-2 text-[var(--accent)]">{item.code} /</span>
                    {item.label}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <BrutalButton
              href={PROFILE.cvUrl}
              download
              variant="accent"
              size="md"
              className="w-full"
            >
              Descargar CV ↓
            </BrutalButton>
          </div>
        </nav>
      )}
    </header>
  );
}
