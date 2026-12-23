"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProjectBlueprintCover } from "@/components/atoms/ProjectBlueprintCover";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES, type ProjectCategory } from "@/data/projects";

const FILTERS: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "Full-Stack & Producto",
  "IA & Herramientas",
  "Fintech & Sistemas",
];

export function WorkGridSection() {
  const [filter, setFilter] = useState<"Todos" | ProjectCategory>("Todos");

  const visible =
    filter === "Todos"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

  const countFor = (cat: "Todos" | ProjectCategory) =>
    cat === "Todos"
      ? CASE_STUDIES.length
      : CASE_STUDIES.filter((c) => c.category === cat).length;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b-[1.5px] border-[var(--line)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              01 / Proyectos Destacados · Producción &amp; Arquitectura
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
            >
              Software llevado a producción.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar proyectos"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 border-[1.5px] border-[var(--line)] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-[background-color,color,box-shadow,transform] duration-150 cursor-pointer select-none active:translate-x-[1px] active:translate-y-[1px] ${
                    active
                      ? "bg-[var(--ink)] text-[var(--paper)] shadow-[var(--brutal-shadow-sm)]"
                      : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      active ? "text-[var(--accent-bright)]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {countFor(cat)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {visible.map((project) => {
            const cover = project.screenshots?.[0];
            return (
              <article
                key={project.slug}
                className="brutal-interactive group flex flex-col overflow-hidden bg-[var(--surface)]"
              >
                {/* Brutalist top metadata bar */}
                <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2.5 font-mono text-xs font-bold uppercase">
                  <span className="tabular-nums text-[var(--ink)]">
                    {project.code} · {project.year}
                  </span>
                  <span className="bg-[var(--accent)] px-2 py-0.5 text-[10px] text-white">
                    {project.impactMetric}
                  </span>
                </div>

                {/* Visual Cover: Real Screenshot OR Custom Technical Blueprint */}
                <Link
                  href={`/work/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-[var(--line)] bg-[#0D0D0D]"
                >
                  {cover ? (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      width={1440}
                      height={900}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectBlueprintCover
                      variant={project.blueprintVariant ?? "mcp"}
                    />
                  )}
                </Link>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
                      <span>{project.client}</span>
                      <span>{project.role}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t-[1.5px] border-[var(--line-soft)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--line-soft)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent)] hover:underline"
                      >
                        Ver caso de estudio →
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-bold text-[var(--blueprint)] hover:underline"
                        >
                          Ver en vivo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* AI & MCP Engineering Lab Strip */}
        <div className="mt-14 border-[1.5px] border-[var(--line)] bg-[var(--surface)] shadow-[var(--brutal-shadow)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--paper)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 bg-[var(--accent-bright)]" aria-hidden="true" />
              01.B / LABORATORIO DE IA &amp; MCP
            </span>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-bright)] hover:underline"
            >
              github.com/{PROFILE.handle} ↗
            </a>
          </div>

          <div className="grid divide-y-[1.5px] divide-[var(--line)] md:grid-cols-2 md:divide-x-[1.5px] md:divide-y-0">
            {PROFILE.aiHighlights.map((lab) => (
              <article key={lab.code} className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase">
                    <span className="text-[var(--accent)]">{lab.code}</span>
                    <span className="border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[10px] text-[var(--ink)]">
                      {lab.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[var(--ink)]">
                    {lab.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {lab.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {lab.stack.map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--line-soft)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
