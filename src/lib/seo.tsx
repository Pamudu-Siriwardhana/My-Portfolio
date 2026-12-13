import { certifications, education, profile, projects, siteUrl, skillGroups, socials, type Project } from "@/data/profile";

export const seo = {
  title: `${profile.name} · AI & Data Science Undergraduate & Full-Stack Developer`,
  shortTitle: profile.name,
  description: `${profile.name} is a second-year AI & Data Science undergraduate at Robert Gordon University (IIT Colombo), Sri Lanka, building full-stack Java and Spring Boot applications and learning machine learning.`,
  keywords: [
    profile.name,
    "Pamudu",
    "AI and Data Science undergraduate",
    "Data Science student Sri Lanka",
    "Machine learning student",
    "Full-stack Java developer",
    "Spring Boot developer",
    "Software engineering internship Sri Lanka",
    "IIT Colombo",
    "Robert Gordon University",
    "Ambalangoda",
    "Portfolio",
  ],
};

const sameAs = socials.filter((s) => s.key !== "email").map((s) => s.href);

/** schema.org graph for the home page: Person + WebSite + ProfilePage. */
export function homeJsonLd() {
  const personId = `${siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.fullName,
        givenName: profile.firstName,
        familyName: profile.lastName,
        url: siteUrl,
        image: `${siteUrl}${profile.photo}`,
        email: `mailto:${profile.email}`,
        jobTitle: profile.title,
        description: profile.tagline,
        address: { "@type": "PostalAddress", addressLocality: "Ambalangoda", addressRegion: "Southern Province", addressCountry: "LK" },
        alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
        knowsAbout: [...new Set(skillGroups.filter((g) => !g.title.includes("Spoken")).flatMap((g) => g.skills.map((s) => s.name))), "Machine Learning", "Data Science"],
        knowsLanguage: skillGroups.find((g) => g.title.includes("Spoken"))?.skills.map((s) => s.name),
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        description: seo.description,
        inLanguage: "en",
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: seo.title,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        hasPart: projects.map((p) => ({ "@id": `${siteUrl}/projects/${p.slug}#project` })),
      },
    ],
  };
}

/** schema.org for a project page: the software + breadcrumbs. */
export function projectJsonLd(p: Project) {
  const url = `${siteUrl}/projects/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#project`,
        name: p.name,
        headline: `${p.name}: ${p.subtitle}`,
        description: p.summary,
        url,
        codeRepository: p.github,
        programmingLanguage: p.stack.filter((s) => /java|javascript|python/i.test(s)),
        keywords: p.stack.join(", "),
        image: p.image ? `${siteUrl}${p.image}` : undefined,
        dateCreated: p.date,
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Work", item: `${siteUrl}/#work` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inlined; escape "<" so content can never close the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
