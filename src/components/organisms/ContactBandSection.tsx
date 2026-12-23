import { BrutalButton } from "@/components/atoms/BrutalButton";
import { CopyEmailButton } from "@/components/atoms/CopyEmailButton";
import { PROFILE } from "@/data/profile";

export function ContactBandSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="bg-swiss-dots py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="brutal-box overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[var(--paper)] sm:px-8">
            <span>05 / LA SIGUIENTE CONVERSACIÓN</span>
            <span className="text-[var(--accent-bright)]">RESPUESTA DIRECTA · COLOMBIA (UTC-5)</span>
          </div>

          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                id="contact-heading"
                className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-6xl"
              >
                Todo empieza con un hola.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                ¿Necesitas un producto full-stack de punta a punta, integrar agentes de IA / servidores MCP o conectar software con operación real? Conversemos.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <BrutalButton href={`mailto:${PROFILE.email}`} variant="accent" size="lg">
                  Escribir correo →
                </BrutalButton>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </div>

            <div className="border-[1.5px] border-[var(--line)] bg-[var(--paper)] p-5 font-mono text-xs lg:col-span-5">
              <dl className="divide-y divide-[var(--line-soft)]">
                <div className="flex items-center justify-between gap-2 py-3 first:pt-0">
                  <dt className="text-[var(--ink-muted)]">CORREO</dt>
                  <dd>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-bold text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-3">
                  <dt className="text-[var(--ink-muted)]">TELÉFONO</dt>
                  <dd>
                    <a
                      href={PROFILE.phoneHref}
                      className="font-bold tabular-nums text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-3">
                  <dt className="text-[var(--ink-muted)]">PERFILES</dt>
                  <dd className="flex flex-wrap justify-end gap-3 font-bold">
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--blueprint)] hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--blueprint)] hover:underline"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={PROFILE.socials.chronosoft}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent)] hover:underline"
                    >
                      ChronoSoft ↗
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 pt-3">
                  <dt className="text-[var(--ink-muted)]">CURRÍCULUM</dt>
                  <dd className="flex items-center gap-3 font-bold">
                    <a
                      href={PROFILE.cvUrls.es}
                      download
                      className="text-[var(--ink)] underline underline-offset-2 transition-colors hover:text-[var(--accent)]"
                    >
                      PDF ES ↓
                    </a>
                    <span className="text-[var(--line-soft)]" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={PROFILE.cvUrls.en}
                      download
                      className="text-[var(--blueprint)] underline underline-offset-2 transition-colors hover:text-[var(--accent)]"
                    >
                      PDF EN ↓
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
