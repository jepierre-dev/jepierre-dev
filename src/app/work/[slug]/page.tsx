import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrutalButton } from "@/components/atoms/BrutalButton";
import { CaseStudyGallery } from "@/components/organisms/CaseStudyGallery";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  return {
    title: `${cs.title} · Case Study`,
    description: cs.summary,
    alternates: { canonical: `/work/${cs.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const currentIdx = CASE_STUDIES.findIndex((c) => c.slug === cs.slug);
  const nextCase = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <main id="main-content" className="pb-20">
      {/* Case Study Editorial Header */}
      <section className="border-b-[1.5px] border-[var(--line)] bg-swiss-dots py-12 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
          >
            ← Volver a todos los proyectos
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase">
            <span className="border-[1.5px] border-[var(--line)] bg-[var(--ink)] px-3 py-1 text-[var(--paper)]">
              {cs.code}
            </span>
            <span className="border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-white">
              {cs.impactMetric}
            </span>
            <span className="border-[1.5px] border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--ink)]">
              {cs.category}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.04em] text-[var(--ink)] sm:text-6xl">
            {cs.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-[var(--ink-muted)] sm:text-xl">
            {cs.tagline}
          </p>

          {/* Metadata Dossier Bar */}
          <dl className="brutal-box mt-8 grid divide-y-[1.5px] divide-[var(--line)] sm:grid-cols-3 sm:divide-x-[1.5px] sm:divide-y-0">
            <div className="p-4">
              <dt className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                Cliente / Contexto
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-[var(--ink)]">
                {cs.client}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                Rol
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-[var(--ink)]">
                {cs.role}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                Año
              </dt>
              <dd className="mt-1 font-mono text-base font-bold text-[var(--accent)]">
                {cs.year}
              </dd>
            </div>
          </dl>

          {cs.liveUrl && (
            <div className="mt-6">
              <BrutalButton
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="blueprint"
                size="md"
              >
                Visitar producto en vivo ↗
              </BrutalButton>
            </div>
          )}
        </div>
      </section>

      {/* Case Study Deep Dive */}
      <div className="mx-auto max-w-5xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {cs.screenshots && cs.screenshots.length > 0 && (
          <section aria-labelledby="shots-heading">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              01 / Pantallas reales en producción
            </p>
            <h2
              id="shots-heading"
              className="mt-2 font-display text-2xl font-extrabold text-[var(--ink)] sm:text-3xl"
            >
              Interfaz en operación
            </h2>
            <div className="mt-6">
              <CaseStudyGallery shots={cs.screenshots} />
            </div>
          </section>
        )}

        {/* Problem */}
        <section aria-labelledby="problem-heading" className="brutal-box p-6 sm:p-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            El problema en campo
          </p>
          <h2
            id="problem-heading"
            className="mt-2 font-display text-2xl font-extrabold text-[var(--ink)]"
          >
            Qué necesitábamos destrabar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            {cs.problem}
          </p>
        </section>

        {/* UX Decisions & Architecture Split */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="brutal-box p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Decisiones UX & Producto
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink)]">
              {cs.uxDecisions.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="mt-1 font-mono font-bold text-[var(--accent)]">→</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="brutal-box p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--blueprint)]">
              Arquitectura & Ejecución
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink)]">
              {cs.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-1 font-mono font-bold text-[var(--blueprint)]">◆</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Outcomes */}
        <section className="border-[1.5px] border-[var(--line)] bg-[var(--ink)] p-6 text-[var(--paper)] sm:p-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-bright)]">
            Impacto medible
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {cs.outcomes.map((out) => (
              <li
                key={out}
                className="border border-[var(--paper)]/25 p-4 text-sm font-semibold leading-relaxed"
              >
                {out}
              </li>
            ))}
          </ul>
        </section>

        {/* Next Case Study + Contact */}
        <div className="flex flex-col justify-between gap-4 border-t-[1.5px] border-[var(--line)] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase text-[var(--ink-muted)]">
              Siguiente Case Study
            </p>
            <Link
              href={`/work/${nextCase.slug}`}
              className="mt-1 inline-block font-display text-2xl font-extrabold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              {nextCase.code} · {nextCase.title} →
            </Link>
          </div>
          <BrutalButton href={`mailto:${PROFILE.email}`} variant="accent" size="md">
            Hablemos de un proyecto similar →
          </BrutalButton>
        </div>
      </div>
    </main>
  );
}
