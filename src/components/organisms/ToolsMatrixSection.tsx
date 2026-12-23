"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

type LensId = (typeof PROFILE.stackLenses)[number]["id"];

function QuadrantGlyph({ index }: { index: string }) {
  if (index === "A") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M10 2v3M10 15v3M2 10h3M15 10h3M4.5 4.5l2 2M13.5 13.5l2 2M15.5 4.5l-2 2M6.5 13.5l-2 2" />
        <rect x="7" y="7" width="6" height="6" />
      </svg>
    );
  }
  if (index === "B") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="2.5" y="3" width="15" height="10" />
        <path d="M7 17h6M10 13v4" />
      </svg>
    );
  }
  if (index === "C") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="3" width="14" height="4.5" />
        <rect x="3" y="12.5" width="14" height="4.5" />
        <path d="M6 7.5v5M14 7.5v5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="10" cy="10" r="3" />
      <path d="M10 2.5V5M10 15v2.5M2.5 10H5M15 10h2.5M4.7 4.7l1.8 1.8M13.5 13.5l1.8 1.8M15.3 4.7l-1.8 1.8M6.5 13.5l-1.8 1.8" />
    </svg>
  );
}

export function ToolsMatrixSection() {
  const [activeLens, setActiveLens] = useState<LensId>("all");

  const lens =
    PROFILE.stackLenses.find((l) => l.id === activeLens) ?? PROFILE.stackLenses[0];
  const isFiltered = activeLens !== "all";

  return (
    <section
      id="herramientas"
      aria-labelledby="tools-heading"
      className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              04 / Stack &amp; Capacidades IA
            </p>
            <h2
              id="tools-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
            >
              Cada herramienta respaldada por producción.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              Sin barras de porcentaje inventadas. Selecciona un proyecto para ver exactamente qué piezas del stack lo impulsan de punta a punta.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[var(--accent)]" aria-hidden="true" />
              Uso principal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 border-[1.5px] border-[var(--line)] bg-[var(--surface)]" aria-hidden="true" />
              Ecosistema
            </span>
          </div>
        </div>

        {/* Interactive Project Lens Filter Bar */}
        <div className="mt-10 border-[1.5px] border-[var(--line)] bg-[var(--paper)] shadow-[var(--brutal-shadow)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-4 py-3 sm:px-6">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[var(--ink)]">
              INSPECCIONAR POR SISTEMA:
            </span>
            <div
              role="group"
              aria-label="Resaltar tecnologías usadas por proyecto"
              className="flex flex-wrap gap-1.5"
            >
              {PROFILE.stackLenses.map((item) => {
                const selected = item.id === activeLens;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLens(item.id)}
                    aria-pressed={selected}
                    className={`border-[1.5px] border-[var(--line)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition-[background-color,color,box-shadow,transform] duration-150 cursor-pointer select-none active:translate-x-[1px] active:translate-y-[1px] ${
                      selected
                        ? "bg-[var(--ink)] text-[var(--paper)] shadow-[2px_2px_0_var(--accent)]"
                        : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--paper)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Lens Architectural Summary Readout */}
          <div className="flex flex-col justify-between gap-3 border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-3.5 font-mono text-xs text-[var(--paper)] sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-2.5 sm:items-center">
              <span className="mt-1 h-2 w-2 shrink-0 bg-[var(--accent-bright)] sm:mt-0" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-extrabold uppercase text-[var(--accent-bright)]">
                  {lens.label}:
                </span>{" "}
                <span className="text-[var(--paper)]/90">{lens.summary}</span>
              </p>
            </div>
            {lens.href && lens.cta && (
              lens.href.startsWith("http") ? (
                <a
                  href={lens.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-bold uppercase text-[var(--accent-bright)] hover:underline"
                >
                  {lens.cta}
                </a>
              ) : (
                <Link
                  href={lens.href}
                  className="shrink-0 font-bold uppercase text-[var(--accent-bright)] hover:underline"
                >
                  {lens.cta}
                </Link>
              )
            )}
          </div>

          {/* 2x2 Architectural Matrix */}
          <div className="grid md:grid-cols-2">
            {PROFILE.toolsMatrix.map((quadrant, idx) => {
              const matchedCount = isFiltered
                ? quadrant.items.filter((t) =>
                    (t.projects as readonly string[]).includes(activeLens)
                  ).length
                : quadrant.items.length;

              const isAiQuadrant = quadrant.index === "A";

              return (
                <article
                  key={quadrant.index}
                  className={`flex flex-col justify-between bg-[var(--paper)] p-6 transition-opacity duration-150 sm:p-7 ${
                    idx % 2 === 0 ? "md:border-r-[1.5px] md:border-[var(--line)]" : ""
                  } ${idx < 2 ? "border-b-[1.5px] border-[var(--line)]" : ""} ${
                    idx === 2 ? "border-b-[1.5px] border-[var(--line)] md:border-b-0" : ""
                  } ${isFiltered && matchedCount === 0 ? "opacity-50" : "opacity-100"}`}
                >
                  <div>
                    {/* Quadrant Top Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center border-[1.5px] border-[var(--line)] ${
                            isAiQuadrant
                              ? "bg-[var(--accent)] text-white"
                              : "bg-[var(--surface)] text-[var(--ink)]"
                          }`}
                        >
                          <QuadrantGlyph index={quadrant.index} />
                        </span>
                        <div>
                          <span className="block font-mono text-[10px] font-extrabold uppercase tracking-widest text-[var(--accent)]">
                            CAPA {quadrant.index}
                          </span>
                          <span className="block font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink)]">
                            {quadrant.code}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`border border-[var(--line)] px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums uppercase ${
                          isFiltered && matchedCount > 0
                            ? "bg-[var(--accent)] text-white"
                            : "bg-[var(--surface)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {isFiltered
                          ? `${matchedCount} / ${quadrant.items.length} ACTIVAS`
                          : `0${quadrant.items.length} ÍTEMS`}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl">
                      {quadrant.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {quadrant.subtitle}
                    </p>

                    {/* Technology Chips with Core vs Ecosystem & Lens Highlight */}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {quadrant.items.map((tool) => {
                        const matchesLens =
                          !isFiltered ||
                          (tool.projects as readonly string[]).includes(activeLens);

                        return (
                          <li
                            key={tool.name}
                            className={`inline-flex items-center gap-2 border-[1.5px] px-3 py-1.5 font-mono text-xs font-bold transition-[opacity,background-color,color,border-color,box-shadow,transform] duration-150 ${
                              isFiltered
                                ? matchesLens
                                  ? "border-[var(--line)] bg-[var(--accent)] text-white shadow-[2px_2px_0_var(--line)]"
                                  : "border-[var(--line-soft)] bg-[var(--surface)] text-[var(--ink-muted)] opacity-35"
                                : tool.core
                                  ? "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--line)]"
                                  : "border-[var(--line-soft)] bg-[var(--surface)] text-[var(--ink-muted)]"
                            }`}
                          >
                            {!isFiltered && tool.core && (
                              <span
                                className="h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{tool.name}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Production Proof Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-soft)] pt-3.5 font-mono text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                      En producción:
                    </span>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {quadrant.proof.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="font-bold text-[var(--blueprint)] hover:text-[var(--accent)] hover:underline"
                        >
                          {item.label} ↗
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
