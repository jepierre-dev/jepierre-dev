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
          <div className="border-b-[1.5px] border-[var(--line)] bg-[var(--ink)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[var(--paper)] sm:px-8">
            05 / LA SIGUIENTE CONVERSACIÓN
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
                ¿Una idea, un producto complejo, un sistema de diseño o un reto que involucra software y operación real? Me gustaría escucharte.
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
                      className="font-bold text-[var(--ink)] hover:text-[var(--accent)]"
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
                      className="font-bold text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-3">
                  <dt className="text-[var(--ink-muted)]">PERFILES</dt>
                  <dd className="flex gap-3 font-bold">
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
                  <dd>
                    <a
                      href={PROFILE.cvUrl}
                      download
                      className="font-bold text-[var(--ink)] underline underline-offset-2 hover:text-[var(--accent)]"
                    >
                      Descargar CV (PDF) ↓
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
