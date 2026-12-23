"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export function CaseStudyGallery({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState<Shot | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOut = false;
    const onDown = (e: PointerEvent) => { downOut = outside(e); };
    const onUp = (e: PointerEvent) => { if (downOut && outside(e)) dialog.close(); };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {shots.map((shot) => (
          <figure key={shot.src} className="brutal-box overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setActive(shot);
                dialogRef.current?.showModal();
              }}
              aria-label={`Ampliar captura: ${shot.caption}`}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-[var(--line)] bg-[#0D0D0D] cursor-zoom-in"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1440}
                height={900}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              />
            </button>
            <figcaption className="p-4 font-mono text-xs text-[var(--ink-muted)]">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="shot-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {active && (
          <div>
            <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-3 font-mono text-xs font-bold uppercase text-[var(--paper)]">
              <h1 id="shot-dialog-title" className="truncate pr-4">
                {active.caption}
              </h1>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="border border-[var(--paper)] px-2.5 py-1 text-xs cursor-pointer"
              >
                CERRAR ×
              </button>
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
