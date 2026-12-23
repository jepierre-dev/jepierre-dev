"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export function CaseStudyGallery({ shots }: { shots: Shot[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const active = activeIdx !== null ? shots[activeIdx] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setActiveIdx(null);
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let downOut = false;
    const onDown = (e: PointerEvent) => {
      downOut = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOut && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    if (activeIdx === null || shots.length <= 1) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIdx((i) => (i === null ? 0 : (i + 1) % shots.length));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIdx((i) =>
          i === null ? 0 : (i - 1 + shots.length) % shots.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, shots.length]);

  const openShot = (idx: number) => {
    setActiveIdx(idx);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {shots.map((shot, idx) => (
          <figure key={shot.src} className="brutal-box group overflow-hidden">
            <button
              type="button"
              onClick={() => openShot(idx)}
              aria-label={`Ampliar captura ${idx + 1} de ${shots.length}: ${shot.caption}`}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-[var(--line)] bg-[#0D0D0D] cursor-zoom-in"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1440}
                height={900}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-3 right-3 border border-[var(--line)] bg-[var(--ink)]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--paper)]">
                AMPLIAR ⤢
              </span>
            </button>
            <figcaption className="flex items-start justify-between gap-3 p-4 font-mono text-xs text-[var(--ink-muted)]">
              <span>{shot.caption}</span>
              <span className="shrink-0 font-bold tabular-nums text-[var(--accent)]">
                0{idx + 1}/0{shots.length}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="shot-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {active && activeIdx !== null && (
          <div>
            <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-3 font-mono text-xs font-bold uppercase text-[var(--paper)]">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 bg-[var(--accent)] px-2 py-0.5 text-[10px] tabular-nums text-white">
                  0{activeIdx + 1} / 0{shots.length}
                </span>
                <p id="shot-dialog-title" className="truncate">
                  {active.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {shots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((activeIdx - 1 + shots.length) % shots.length)
                      }
                      aria-label="Captura anterior"
                      className="border border-[var(--paper)]/40 px-2.5 py-1 text-xs transition-colors hover:border-[var(--paper)] hover:bg-[var(--paper)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((activeIdx + 1) % shots.length)}
                      aria-label="Siguiente captura"
                      className="border border-[var(--paper)]/40 px-2.5 py-1 text-xs transition-colors hover:border-[var(--paper)] hover:bg-[var(--paper)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  autoFocus
                  onClick={() => dialogRef.current?.close()}
                  className="border border-[var(--paper)] px-2.5 py-1 text-xs transition-colors hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white cursor-pointer"
                >
                  CERRAR ×
                </button>
              </div>
            </div>
            <div className="bg-[#0D0D0D] p-2 sm:p-4">
              <Image
                src={active.src}
                alt={active.alt}
                width={1440}
                height={900}
                sizes="95vw"
                className="max-h-[75dvh] w-full object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
