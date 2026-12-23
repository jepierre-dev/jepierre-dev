"use client";

import { useState, type KeyboardEvent } from "react";
import { PROFILE } from "@/data/profile";

export function ProcessAssemblySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const steps = PROFILE.processSteps;
  const current = steps[activeIdx];
  const progressPct = ((activeIdx + 1) / steps.length) * 100;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % steps.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + steps.length) % steps.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIdx(steps.length - 1);
    }
  };

  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              02 / Cómo trabajo · Línea de ensamble Full-Stack &amp; IA
            </p>
            <h2
              id="process-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
            >
              Primero entender. Después construir y automatizar.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              No parto de un framework ni de IA por moda. Parto de la operación real, diseño la arquitectura completa y aplico automatización donde multiplica resultados.
            </p>
          </div>

          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            <span className="tabular-nums text-[var(--ink)]">{current.index}</span> / 06 ·{" "}
            <span className="text-[var(--accent)]">{current.focusTag}</span>
          </div>
        </div>

        {/* Continuous progress track */}
        <div
          aria-hidden="true"
          className="mt-8 h-2 w-full border-[1.5px] border-[var(--line)] bg-[var(--paper)]"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Interactive 6-station Swiss Assembly Line */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Etapas del proceso de ingeniería"
            onKeyDown={handleKeyDown}
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7"
          >
            {steps.map((step, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={step.index}
                  id={`step-tab-${step.index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`step-panel-${step.index}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex flex-col justify-between border-[1.5px] border-[var(--line)] p-4 text-left transition-[transform,box-shadow,background-color,color] duration-150 cursor-pointer select-none active:translate-x-[1px] active:translate-y-[1px] ${
                    selected
                      ? "bg-[var(--ink)] text-[var(--paper)] shadow-[var(--brutal-shadow)] -translate-x-0.5 -translate-y-0.5"
                      : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-extrabold tabular-nums ${
                        selected ? "text-[var(--accent-bright)]" : "text-[var(--accent)]"
                      }`}
                    >
                      {step.index} /
                    </span>
                    <span
                      className={`font-mono text-[9px] font-bold uppercase tracking-wider ${
                        selected ? "text-[var(--paper)]/70" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {step.focusTag}
                    </span>
                  </div>
                  <div className="mt-4">
                    <span className="block font-display text-base font-extrabold tracking-tight">
                      {step.title}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        selected ? "text-[var(--paper)]/80" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {step.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Detail Panel */}
          <div
            id={`step-panel-${current.index}`}
            role="tabpanel"
            aria-labelledby={`step-tab-${current.index}`}
            className="brutal-box flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--accent)] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                <span className="tabular-nums">ESTACIÓN {current.index} DE 06</span>
                <span>{current.focusTag}</span>
              </div>
              <div key={current.index} className="animate-page-enter p-6">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--blueprint)]">
                  {current.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {current.description}
                </p>
              </div>
            </div>

            <div className="border-t-[1.5px] border-[var(--line)] bg-[var(--paper)] px-6 py-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Entregables clave en esta etapa
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-[var(--ink)]">
                {current.deliverables}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--line-soft)] pt-3 font-mono text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i - 1 + steps.length) % steps.length)}
                  className="text-[var(--ink)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % steps.length)}
                  className="text-[var(--accent)] transition-colors hover:underline cursor-pointer"
                >
                  Siguiente →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
