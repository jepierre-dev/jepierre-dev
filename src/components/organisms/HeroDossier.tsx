import { BrutalButton } from "@/components/atoms/BrutalButton";
import { CvDownloadMenu } from "@/components/atoms/CvDownloadMenu";
import { PROFILE } from "@/data/profile";

export function HeroDossier() {
  return (
    <section
      aria-labelledby="hero-title"
      className="border-b-[1.5px] border-[var(--line)] bg-swiss-dots"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left 7 cols: Massive Swiss Display Statement */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider sm:text-xs">
              <span className="inline-flex items-center gap-2 border-[1.5px] border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--ink)]">
                <span
                  className="animate-status-pulse h-2 w-2 bg-emerald-500"
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </span>
              <span className="border-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-3 py-1 text-[var(--ink-muted)]">
                {PROFILE.eyebrow}
              </span>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 border-l-[3px] border-[var(--accent)] pl-3 font-mono text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] sm:text-sm">
              <span>00 /</span>
              <span>{PROFILE.role}</span>
            </div>

            <h1
              id="hero-title"
              className="mt-4 text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[5rem]"
            >
              {PROFILE.headlineLead}{" "}
              <span className="inline-block border-[2px] border-[var(--line)] bg-[var(--accent)] px-2.5 py-0.5 text-white shadow-[4px_4px_0_var(--line)]">
                {PROFILE.headlineAccent}
              </span>{" "}
              {PROFILE.headlineTail}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <BrutalButton href="#work" variant="accent" size="lg">
                Ver Proyectos ↓
              </BrutalButton>
              <BrutalButton href="#contacto" variant="paper" size="lg">
                Hablemos →
              </BrutalButton>
              <CvDownloadMenu variant="hero" />
            </div>
          </div>

          {/* Right 5 cols: Swiss Brutalist Technical Dossier Card */}
          <aside
            aria-label="Ficha técnica de Jean Ortiz"
            className="brutal-box overflow-hidden lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--paper)]">
              <span>FICHA · 2026</span>
              <span className="text-[var(--accent-bright)]">{PROFILE.roleShort}</span>
            </div>

            <div className="p-5">
              <dl className="grid grid-cols-2 gap-3">
                {PROFILE.dossierMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="border-[1.5px] border-[var(--line)] bg-[var(--paper)] p-3 transition-colors hover:border-[var(--accent)]"
                  >
                    <dd className="font-mono text-lg font-extrabold tracking-tight tabular-nums text-[var(--accent)] sm:text-xl">
                      {m.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-semibold leading-snug text-[var(--ink)]">
                      {m.label}
                    </dt>
                  </div>
                ))}
              </dl>

              {/* Compact terminal capability readout */}
              <div className="mt-4 border-[1.5px] border-[var(--line)] bg-[var(--ink)] px-3.5 py-3 font-mono text-[11px] leading-relaxed text-[var(--paper)]">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-bright)]">
                  CAPACIDADES CLAVE
                </p>
                <ul className="mt-1.5 space-y-1">
                  {PROFILE.dossierCapabilities.map((line) => (
                    <li key={line} className="flex items-center gap-2 truncate">
                      <span className="text-[var(--accent-bright)]" aria-hidden="true">
                        &gt;
                      </span>
                      <span className="truncate">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-[var(--line)] pt-3.5 font-mono text-xs text-[var(--ink-muted)]">
                <p className="font-bold text-[var(--ink)]">
                  Cofundador ·{" "}
                  <a
                    href={PROFILE.socials.chronosoft}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--blueprint)] underline underline-offset-2"
                  >
                    ChronoSoft ↗
                  </a>
                </p>
                <p className="text-[11px]">ITM · Azure AZ-900</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Exposed Swiss Marquee Strip */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t-[1.5px] border-[var(--line)] bg-[var(--ink)] py-3 text-[var(--paper)]"
      >
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-widest">
          {[...PROFILE.marqueeItems, ...PROFILE.marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[var(--accent-bright)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
