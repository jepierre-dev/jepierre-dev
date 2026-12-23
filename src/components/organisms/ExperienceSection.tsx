import { PROFILE } from "@/data/profile";

export function ExperienceSection() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="experience-heading"
      className="border-b-[1.5px] border-[var(--line)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: About & Bio */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              03 / Sobre mí &amp; Trayectoria
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-4xl"
            >
              Ingeniería práctica orientada a impacto real.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {PROFILE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Education & Certifications compact Swiss table */}
            <div className="mt-8 border-[1.5px] border-[var(--line)] bg-[var(--surface)] shadow-[var(--brutal-shadow-sm)]">
              <div className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                Formación &amp; Certificaciones
              </div>
              <ul className="divide-y divide-[var(--line-soft)]">
                {PROFILE.education.map((edu) => (
                  <li key={edu.title} className="px-4 py-3">
                    <p className="font-mono text-[11px] font-bold tabular-nums text-[var(--accent)]">
                      {edu.period}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">
                      {edu.title}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">{edu.org}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Chronological Experience Swiss Table */}
          <div className="lg:col-span-8">
            <div className="brutal-box divide-y-[1.5px] divide-[var(--line)]">
              {PROFILE.experience.map((job) => (
                <article key={`${job.company}-${job.period}`} className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold tabular-nums text-[var(--ink-muted)]">
                        {job.index} /
                      </span>
                      <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent)]">
                        {job.period}
                      </span>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[var(--ink)]">
                          <span className="h-1.5 w-1.5 bg-emerald-500" aria-hidden="true" />
                          ACTIVO
                        </span>
                      )}
                    </div>
                    <span className="border-[1.5px] border-[var(--line)] bg-[var(--paper)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--ink)]">
                      {job.impact}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                    {job.company}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--blueprint)]">
                    {job.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {job.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[var(--line-soft)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
