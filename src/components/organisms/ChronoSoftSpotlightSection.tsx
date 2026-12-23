import Link from "next/link";
import { BrutalButton } from "@/components/atoms/BrutalButton";
import { ChronoSoftBrutalLogo } from "@/components/atoms/ChronoSoftBrutalLogo";
import { PROFILE } from "@/data/profile";

export function ChronoSoftSpotlightSection() {
  const company = PROFILE.companySpotlight;

  return (
    <section
      id="chronosoft"
      aria-labelledby="chronosoft-heading"
      className="border-b-[1.5px] border-[var(--line)] bg-swiss-dots py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="brutal-box overflow-hidden bg-[var(--surface)]">
          {/* Top editorial ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[var(--paper)] sm:px-8">
            <span className="inline-flex items-center gap-2">
              <span className="text-[var(--accent-bright)]" aria-hidden="true">
                ★
              </span>
              <span>{company.eyebrow}</span>
            </span>
            <span className="text-[var(--accent-bright)]">{company.badge}</span>
          </div>

          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            {/* Left 7 cols: Brutalist brand lockup, founder statement & primary CTA */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--line)] bg-[var(--paper)] px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[var(--ink)]">
                <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
                <span>PRODUCTOS PROPIOS &amp; SOFTWARE A LA MEDIDA</span>
              </div>

              {/* Official ChronoSoft Swiss Neo-Brutalist Lockup */}
              <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ir a la landing oficial de ChronoSoft"
                  className="brutal-interactive inline-flex h-20 w-20 shrink-0 items-center justify-center bg-[var(--paper)] p-3 sm:h-24 sm:w-24"
                >
                  <ChronoSoftBrutalLogo className="h-full w-auto" />
                </a>

                <div>
                  <h2
                    id="chronosoft-heading"
                    className="flex flex-wrap items-center gap-2 font-display text-4xl font-extrabold leading-none tracking-[-0.045em] text-[var(--ink)] sm:text-5xl"
                  >
                    <span>CHRONO</span>
                    <span className="inline-block border-[2px] border-[var(--line)] bg-[var(--accent)] px-2.5 py-0.5 text-white shadow-[4px_4px_0_var(--line)]">
                      SOFT
                    </span>
                  </h2>
                  <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    INGENIERÍA DE PRODUCTO · {company.displayUrl}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-2xl font-display text-lg font-bold leading-snug text-[var(--ink)] sm:text-xl">
                {company.tagline}
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {company.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <BrutalButton
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="accent"
                  size="lg"
                >
                  Visitar {company.displayUrl} ↗
                </BrutalButton>
                <BrutalButton href="/work/chrono-parking" variant="paper" size="lg">
                  Ver Chrono Parking →
                </BrutalButton>
              </div>
            </div>

            {/* Right 5 cols: Ecosystem directory card */}
            <div className="border-[1.5px] border-[var(--line)] bg-[var(--paper)] lg:col-span-5">
              <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[var(--ink)]">
                <span>ECOSISTEMA CHRONOSOFT</span>
                <span className="text-[var(--accent)]">COLOMBIA</span>
              </div>

              <ul className="divide-y divide-[var(--line-soft)]">
                {company.pillars.map((pillar) => (
                  <li key={pillar.code}>
                    <Link
                      href={pillar.href}
                      className="group flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--surface)]"
                    >
                      <div>
                        <p className="font-mono text-xs font-extrabold text-[var(--ink)] group-hover:text-[var(--accent)]">
                          <span className="mr-2 tabular-nums text-[var(--accent)]">
                            {pillar.code} /
                          </span>
                          {pillar.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                          {pillar.detail}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-xs font-bold text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-3 font-mono text-xs font-bold text-[var(--paper)] transition-colors hover:bg-[var(--blueprint)] hover:text-white"
              >
                <span>LANDING OFICIAL</span>
                <span className="underline underline-offset-2">{company.displayUrl} ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
