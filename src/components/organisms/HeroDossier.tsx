import { BrutalButton } from "@/components/atoms/BrutalButton";
import { PROFILE } from "@/data/profile";

export function HeroDossier() {
  return (
    <section
      aria-labelledby="hero-title"
      className="border-b-[1.5px] border-[var(--line)] bg-swiss-dots"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left 8 cols: Massive Swiss Display Statement */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-wider">
              <span className="inline-flex items-center gap-2 border-[1.5px] border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--ink)]">
                <span className="h-2 w-2 bg-emerald-500" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="border-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-3 py-1 text-[var(--ink-muted)]">
                {PROFILE.eyebrow}
              </span>
            </div>

            <p className="mt-7 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              00 / {PROFILE.role}
            </p>

            <h1
              id="hero-title"
              className="mt-3 font-display text-5xl font-extrabold leading-[0.96] tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[5.25rem]"
            >
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <BrutalButton href="#work" variant="accent" size="lg">
                Ver Case Studies ↓
              </BrutalButton>
              <BrutalButton href="#contacto" variant="paper" size="lg">
                Hablemos →
              </BrutalButton>
              <BrutalButton
                href={PROFILE.cvUrl}
                download
                variant="ink"
                size="lg"
              >
                CV PDF ↓
              </BrutalButton>
            </div>
          </div>

          {/* Right 4 cols: Swiss Brutalist Dossier Card */}
          <aside
            aria-label="Ficha técnica de Jean Ortiz"
            className="brutal-box lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--paper)]">
              <span>DOSSIER · 2026</span>
              <span className="text-[var(--accent-bright)]">UX + CODE</span>
            </div>

            <div className="p-5">
              <dl className="grid grid-cols-2 gap-4">
                {PROFILE.dossierMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="border-[1.5px] border-[var(--line)] bg-[var(--paper)] p-3"
                  >
                    <dd className="font-mono text-lg font-extrabold tracking-tight text-[var(--accent)]">
                      {m.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-semibold leading-snug text-[var(--ink)]">
                      {m.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="mt-4 border-t-[1.5px] border-[var(--line)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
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
                <p className="mt-1">Ing. en Sistemas (ITM) · Azure AZ-900</p>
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
