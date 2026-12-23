import { PROFILE } from "@/data/profile";

export function ToolsMatrixSection() {
  return (
    <section
      id="herramientas"
      aria-labelledby="tools-heading"
      className="border-b-[1.5px] border-[var(--line)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            04 / Herramientas por intención
          </p>
          <h2
            id="tools-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl"
          >
            Distintos lenguajes. Una misma intención.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Elijo las herramientas por el problema que resuelven, no por el ruido que hacen.
          </p>
        </div>

        <div className="mt-12 grid border-[1.5px] border-[var(--line)] md:grid-cols-2">
          {PROFILE.toolsMatrix.map((quadrant, idx) => (
            <article
              key={quadrant.index}
              className={`flex flex-col justify-between bg-[var(--paper)] p-6 sm:p-8 ${
                idx % 2 === 0 ? "md:border-r-[1.5px] md:border-[var(--line)]" : ""
              } ${idx < 2 ? "border-b-[1.5px] border-[var(--line)]" : ""} ${
                idx === 2 ? "border-b-[1.5px] border-[var(--line)] md:border-b-0" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center border-[1.5px] border-[var(--line)] bg-[var(--surface)] font-mono text-xs font-extrabold text-[var(--accent)]">
                    {quadrant.index}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {quadrant.subtitle}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl">
                  {quadrant.title}
                </h3>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {quadrant.items.map((tool) => (
                  <li
                    key={tool}
                    className="border-[1.5px] border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-bold text-[var(--ink)]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
