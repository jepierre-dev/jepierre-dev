"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES, type ProjectCategory } from "@/data/projects";

const FILTERS: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "Product & UX",
  "Full-Stack",
  "Industrial & Hardware",
];

export function WorkGridSection() {
  const [filter, setFilter] = useState<"Todos" | ProjectCategory>("Todos");

  const visible =
    filter === "Todos"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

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
              01 / Selected Work · UX & Product Case Studies
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
            >
              Ideas llevadas a producción.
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
                  className={`border-[1.5px] border-[var(--line)] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[var(--ink)] text-[var(--paper)] shadow-[var(--brutal-shadow-sm)]"
                      : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  {cat}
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
                <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2.5 font-mono text-xs font-bold uppercase">
                  <span className="text-[var(--ink)]">
                    {project.code} · {project.year}
                  </span>
                  <span className="bg-[var(--accent)] px-2 py-0.5 text-[10px] text-white">
                    {project.impactMetric}
                  </span>
                </div>

                {/* Visual Cover: Real Screenshot OR Blueprint Architectural Graphic */}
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
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#0F172A] p-6 text-white bg-swiss-dots">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="border border-white/25 px-2.5 py-1 text-[#FF6224]">
                          {project.category.toUpperCase()}
                        </span>
                        <span className="text-slate-300">{project.client}</span>
                      </div>
                      <div>
                        <p className="font-display text-3xl font-extrabold tracking-tight text-white">
                          {project.title}
                        </p>
                        <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-slate-300">
                          {project.tagline}
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-slate-300">
                        <span>{project.role}</span>
                        <span className="font-bold text-[#60A5FA]">VER CASE STUDY →</span>
                      </div>
                    </div>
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
                        className="hover:text-[var(--accent)] transition-colors"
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

                    <div className="mt-4 flex items-center justify-between">
                      <Link
                        href={`/work/${project.slug}`}
                        className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent)] hover:underline"
                      >
                        Leer Case Study completo →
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
      </div>
    </section>
  );
}
