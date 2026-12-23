import { ContactBandSection } from "@/components/organisms/ContactBandSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { HeroDossier } from "@/components/organisms/HeroDossier";
import { ProcessAssemblySection } from "@/components/organisms/ProcessAssemblySection";
import { ToolsMatrixSection } from "@/components/organisms/ToolsMatrixSection";
import { WorkGridSection } from "@/components/organisms/WorkGridSection";
import { PROFILE } from "@/data/profile";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    jobTitle: PROFILE.role,
    url: PROFILE.domain,
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sabaneta",
      addressRegion: "Antioquia",
      addressCountry: "CO",
    },
    sameAs: [
      PROFILE.socials.github,
      PROFILE.socials.linkedin,
      PROFILE.socials.chronosoft,
    ],
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroDossier />
      <WorkGridSection />
      <ProcessAssemblySection />
      <ExperienceSection />
      <ToolsMatrixSection />
      <ContactBandSection />
    </main>
  );
}
