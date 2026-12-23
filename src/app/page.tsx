import { ChronoSoftSpotlightSection } from "@/components/organisms/ChronoSoftSpotlightSection";
import { ContactBandSection } from "@/components/organisms/ContactBandSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { HeroDossier } from "@/components/organisms/HeroDossier";
import { ProcessAssemblySection } from "@/components/organisms/ProcessAssemblySection";
import { ToolsMatrixSection } from "@/components/organisms/ToolsMatrixSection";
import { WorkGridSection } from "@/components/organisms/WorkGridSection";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES } from "@/data/projects";

export default function HomePage() {
  const personId = `${PROFILE.domain}/#person`;
  const orgId = `${PROFILE.domain}/#chronosoft`;
  const websiteId = `${PROFILE.domain}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: PROFILE.domain,
        name: `${PROFILE.name} — ${PROFILE.role}`,
        description: PROFILE.subheadline,
        inLanguage: "es-CO",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${PROFILE.domain}/#profilepage`,
        url: PROFILE.domain,
        name: `${PROFILE.name} — ${PROFILE.role}`,
        description: PROFILE.subheadline,
        inLanguage: "es-CO",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: "2026-12-22",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.name,
        givenName: "Jean Pierre",
        familyName: "Ortiz",
        alternateName: PROFILE.handle,
        jobTitle: PROFILE.role,
        description: PROFILE.subheadline,
        url: PROFILE.domain,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        image: `${PROFILE.domain}/opengraph-image`,
        knowsLanguage: ["es", "en"],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Instituto Tecnológico Metropolitano (ITM)",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
          credentialCategory: "certification",
          recognizedBy: {
            "@type": "Organization",
            name: "Microsoft",
          },
        },
        worksFor: { "@id": orgId },
        knowsAbout: [
          "Full-Stack Development",
          "Artificial Intelligence Engineering",
          "AI Agents",
          "Model Context Protocol (MCP)",
          "n8n Workflow Automation",
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "Flutter",
          "PostgreSQL",
          "Docker",
          "AWS",
          "Microsoft Azure",
          "Design Systems",
        ],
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
          "https://ui.chronosoft.com.co",
        ],
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "ChronoSoft Colombia",
        url: PROFILE.socials.chronosoft,
        description: PROFILE.companySpotlight.description,
        foundingDate: "2024",
        founder: { "@id": personId },
        sameAs: [PROFILE.socials.chronosoft, "https://ui.chronosoft.com.co"],
      },
      {
        "@type": "ItemList",
        "@id": `${PROFILE.domain}/#work`,
        name: "Proyectos destacados de Jean Ortiz",
        itemListElement: CASE_STUDIES.map((cs, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${PROFILE.domain}/work/${cs.slug}`,
          name: cs.title,
        })),
      },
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
      <ChronoSoftSpotlightSection />
      <ProcessAssemblySection />
      <ExperienceSection />
      <ToolsMatrixSection />
      <ContactBandSection />
    </main>
  );
}
