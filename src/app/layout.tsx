import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { JpBrutalLogo } from "@/components/atoms/JpBrutalLogo";
import { BrutalHeader } from "@/components/organisms/BrutalHeader";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.domain),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s · ${PROFILE.name}`,
  },
  description: PROFILE.subheadline,
  keywords: [
    "Jean Ortiz",
    "jepierre-dev",
    "Full-Stack Developer Colombia",
    "AI Developer Colombia",
    "Full-Stack & AI Engineer",
    "Agentes de IA",
    "Servidores MCP",
    "Desarrollador Full-Stack Sabaneta",
    "Next.js NestJS Flutter",
    "ChronoSoft",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: PROFILE.domain,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
  },
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem("jepierre-theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=t;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="min-h-dvh antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-[var(--line)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-white"
        >
          Saltar al contenido
        </a>
        <BrutalHeader />
        {children}
        <footer className="border-t-[1.5px] border-[var(--line)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 font-mono text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <JpBrutalLogo className="h-6 w-6 shrink-0" />
              <span className="font-bold text-[var(--ink)]">
                © 2026 {PROFILE.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>Sabaneta, Antioquia, CO</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-bold">
              <a
                href={PROFILE.cvUrls.es}
                download
                className="text-[var(--ink)] hover:text-[var(--accent)]"
              >
                CV ES ↓
              </a>
              <a
                href={PROFILE.cvUrls.en}
                download
                className="text-[var(--ink)] hover:text-[var(--accent)]"
              >
                CV EN ↓
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--accent)]"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--accent)]"
              >
                GitHub ↗
              </a>
              <a href="#main-content" className="text-[var(--accent)] hover:underline">
                Arriba ↑
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
