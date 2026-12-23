import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrutalButton } from "@/components/atoms/BrutalButton";
import { ProjectBlueprintCover } from "@/components/atoms/ProjectBlueprintCover";
import { CaseStudyGallery } from "@/components/organisms/CaseStudyGallery";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/projects";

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

  const canonicalPath = `/work/${cs.slug}`;
  const coverSrc = cs.screenshots?.[0]?.src;

  return {
    title: `${cs.title} · Caso de estudio`,
    description: cs.summary,
    keywords: [cs.title, cs.category, cs.client, ...cs.stack, PROFILE.name],
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      locale: "es_CO",
      url: `${PROFILE.domain}${canonicalPath}`,
      title: `${cs.title} · Caso de estudio · ${PROFILE.name}`,
      description: cs.summary,
      ...(coverSrc
        ? {
            images: [
              {
                url: coverSrc,
                width: 1440,
                height: 900,
                alt: cs.screenshots?.[0]?.alt ?? cs.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} · ${PROFILE.name}`,
      description: cs.summary,
      ...(coverSrc ? { images: [coverSrc] } : {}),
    },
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
  const caseUrl = `${PROFILE.domain}/work/${cs.slug}`;
  const coverImage = cs.screenshots?.[0]?.src
    ? `${PROFILE.domain}${cs.screenshots[0].src}`
    : `${PROFILE.domain}/opengraph-image`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${caseUrl}#case-study`,
        name: cs.title,
        headline: cs.tagline,
        description: cs.summary,
        url: caseUrl,
        image: coverImage,
        inLanguage: "es-CO",
        keywords: cs.stack.join(", "),
        genre: cs.category,
        author: {
          "@type": "Person",
          "@id": `${PROFILE.domain}/#person`,
          name: PROFILE.name,
          url: PROFILE.domain,
        },
        creator: {
          "@type": "Person",
          "@id": `${PROFILE.domain}/#person`,
          name: PROFILE.name,
        },
        about: {
          "@type": "Thing",
          name: cs.category,
        },
        ...(cs.liveUrl ? { sameAs: cs.liveUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${caseUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: PROFILE.domain,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Proyectos",
            item: `${PROFILE.domain}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: cs.title,
            item: caseUrl,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Case Study Editorial Header */}
      <section className="border-b-[1.5px] border-[var(--line)] bg-swiss-dots py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            <Link href="/" className="hover:text-[var(--accent)]">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#work" className="hover:text-[var(--accent)]">
              Proyectos
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent)]">{cs.title}</span>
          </nav>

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

          <h1 className="mt-5 text-balance font-display text-4xl font-extrabold tracking-[-0.04em] text-[var(--ink)] sm:text-6xl">
            {cs.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-[var(--ink-muted)] sm:text-xl">
            {cs.tagline}
          </p>

          {/* Metadata Dossier Bar */}
          <div className="brutal-box mt-8 overflow-hidden">
            <dl className="grid divide-y-[1.5px] divide-[var(--line)] sm:grid-cols-3 sm:divide-x-[1.5px] sm:divide-y-0">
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
                  Periodo
                </dt>
                <dd className="mt-1 font-mono text-base font-bold tabular-nums text-[var(--accent)]">
                  {cs.year}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-2 border-t-[1.5px] border-[var(--line)] bg-[var(--paper)] px-4 py-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                STACK:
              </span>
              {cs.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {cs.liveUrl && (
              <BrutalButton
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="blueprint"
                size="md"
              >
                Visitar producto en vivo ↗
              </BrutalButton>
            )}
            <BrutalButton href="/#work" variant="paper" size="md">
              ← Todos los proyectos
            </BrutalButton>
          </div>
        </div>
      </section>

      {/* Case Study Deep Dive */}
      <div className="mx-auto max-w-5xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {cs.screenshots && cs.screenshots.length > 0 ? (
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
        ) : cs.blueprintVariant ? (
          <section aria-labelledby="blueprint-heading">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              01 / Esquema del sistema en producción
            </p>
            <h2
              id="blueprint-heading"
              className="mt-2 font-display text-2xl font-extrabold text-[var(--ink)] sm:text-3xl"
            >
              Arquitectura operativa
            </h2>
            <div className="brutal-box mt-6 aspect-[16/8] overflow-hidden">
              <ProjectBlueprintCover variant={cs.blueprintVariant} />
            </div>
          </section>
        ) : null}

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

        {/* Product Decisions & Architecture Split */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="brutal-box p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Decisiones de Producto &amp; UX
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink)]">
              {cs.productDecisions.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono font-bold text-[var(--accent)]">→</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="brutal-box p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--blueprint)]">
              Arquitectura &amp; Ejecución
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink)]">
              {cs.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono font-bold text-[var(--blueprint)]">◆</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Outcomes */}
        <section className="border-[1.5px] border-[var(--line)] bg-[var(--ink)] p-6 text-[var(--paper)] shadow-[var(--brutal-shadow)] sm:p-8">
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
              Siguiente caso de estudio
            </p>
            <Link
              href={`/work/${nextCase.slug}`}
              className="mt-1 inline-block font-display text-2xl font-extrabold text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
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
