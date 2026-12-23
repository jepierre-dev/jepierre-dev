"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";

export function ProcessAssemblySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROFILE.processSteps[activeIdx];

  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            02 / Cómo trabajo · Línea de ensamble UX
          </p>
          <h2
            id="process-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
          >
            Primero entender. Después construir.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            No empiezo por un framework. Empiezo por las personas, las fricciones en campo y el contexto real donde el software va a vivir.
          </p>
        </div>

        {/* Interactive 6-station Swiss Assembly Line */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Etapas del proceso UX"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7"
          >
            {PROFILE.processSteps.map((step, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={step.index}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex flex-col justify-between border-[1.5px] border-[var(--line)] p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? "bg-[var(--ink)] text-[var(--paper)] shadow-[var(--brutal-shadow)] -translate-x-0.5 -translate-y-0.5"
                      : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-extrabold ${
                      selected ? "text-[var(--accent-bright)]" : "text-[var(--accent)]"
                    }`}
                  >
                    {step.index} /
                  </span>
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
            key={current.index}
            role="tabpanel"
            className="brutal-box animate-page-enter flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--accent)] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                <span>ESTACIÓN {current.index} DE 06</span>
                <span>FIG. 02</span>
              </div>
              <div className="p-6">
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
                {current.uxArtifact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
