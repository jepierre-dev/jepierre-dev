"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrutalButton } from "@/components/atoms/BrutalButton";
import { CvDownloadMenu } from "@/components/atoms/CvDownloadMenu";
import { JpBrutalLogo } from "@/components/atoms/JpBrutalLogo";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { id: "work", code: "01", label: "Proyectos", href: "/#work" },
  { id: "proceso", code: "02", label: "Proceso", href: "/#proceso" },
  { id: "trayectoria", code: "03", label: "Trayectoria", href: "/#trayectoria" },
  { id: "herramientas", code: "04", label: "Stack & IA", href: "/#herramientas" },
  { id: "contacto", code: "05", label: "Contacto", href: "/#contacto" },
] as const;

export function BrutalHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;

      const sections = NAV_LINKS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      })).filter(
        (item): item is { id: (typeof NAV_LINKS)[number]["id"]; el: HTMLElement } =>
          item.el !== null
      );

      if (sections.length === 0) return;

      // Bottom of page always activates the final section (Contacto)
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + window.scrollY >= docHeight - 24) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      // Reference line below the sticky header (64px header + comfortable reading offset)
      const activationLine = Math.min(180, window.innerHeight * 0.28);

      // Above the first section = inside Hero (no section highlighted)
      if (sections[0].el.getBoundingClientRect().top > activationLine) {
        setActiveId("");
        return;
      }

      let current: string = sections[0].id;
      for (const sec of sections) {
        if (sec.el.getBoundingClientRect().top <= activationLine) {
          current = sec.id;
        } else {
          break;
        }
      }

      setActiveId(current);
    };

    const scheduleCompute = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute, { passive: true });
    window.addEventListener("hashchange", scheduleCompute);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      window.removeEventListener("hashchange", scheduleCompute);
    };
  }, [pathname]);

  const currentSection =
    pathname === "/" ? activeId : pathname.startsWith("/work") ? "work" : "";

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-[var(--ink)] sm:text-lg"
        >
          <JpBrutalLogo className="h-10 w-10 shrink-0 transition-transform duration-150 [@media(hover:hover)]:group-hover:-translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5" />
          <span>JEAN ORTIZ</span>
          <span className="hidden border-l-[1.5px] border-[var(--line-soft)] pl-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] sm:inline">
            {PROFILE.roleShort}
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`group inline-flex items-center gap-1.5 border-[1.5px] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-[background-color,border-color,color] duration-150 ${
                  isActive
                    ? "border-[var(--line)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-transparent text-[var(--ink)] hover:border-[var(--line)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className={isActive ? "text-[var(--accent-bright)]" : "text-[var(--accent)]"}>
                  {item.code}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <CvDownloadMenu variant="header" />
          </div>
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="brutal-interactive inline-flex h-9 items-center bg-[var(--surface)] px-3 font-mono text-xs font-bold uppercase text-[var(--ink)] lg:hidden cursor-pointer select-none"
          >
            {open ? "CERRAR ×" : "MENÚ ≡"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navegación móvil"
          className="animate-page-enter border-t-[1.5px] border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden"
        >
          <ul className="divide-y divide-[var(--line-soft)]">
            {NAV_LINKS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between px-2 py-3 font-mono text-sm font-bold uppercase ${
                      isActive
                        ? "bg-[var(--ink)] text-[var(--paper)]"
                        : "text-[var(--ink)]"
                    }`}
                  >
                    <span>
                      <span
                        className={`mr-2 ${
                          isActive ? "text-[var(--accent-bright)]" : "text-[var(--accent)]"
                        }`}
                      >
                        {item.code} /
                      </span>
                      {item.label}
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <BrutalButton
              href={PROFILE.cvUrls.es}
              download
              variant="accent"
              size="md"
              className="w-full"
            >
              CV Español ↓
            </BrutalButton>
            <BrutalButton
              href={PROFILE.cvUrls.en}
              download
              variant="ink"
              size="md"
              className="w-full"
            >
              CV Inglés ↓
            </BrutalButton>
          </div>
        </nav>
      )}
    </header>
  );
}
