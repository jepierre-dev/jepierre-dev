"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const KEY = "jepierre-theme";
const EVT = "jepierre:theme-change";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = theme;
}

function getSnapshot(): Theme {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    applyTheme(getSnapshot());
    cb();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVT, cb);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light");
  const isDark = theme === "dark";

  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Ignore storage blocks
    }
    window.dispatchEvent(new Event(EVT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Cambiar a modo papel claro" : "Cambiar a modo brutalista oscuro"}
      className="brutal-interactive inline-flex h-9 items-center gap-1.5 bg-[var(--surface)] px-3 font-mono text-xs font-bold uppercase text-[var(--ink)] cursor-pointer"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 border border-[var(--line)] ${
          isDark ? "bg-[var(--accent-bright)]" : "bg-[var(--ink)]"
        }`}
      />
      <span>{isDark ? "CLARO" : "OSCURO"}</span>
    </button>
  );
}
