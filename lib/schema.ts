import {
  author,
  certificateGroups,
  email,
  Project,
  siteUrl,
  skillsByCategory,
  social,
  toolsIWorkWith,
} from "./site";
import type { CraftComponent } from "./components-data";

/**
 * Returns canonical Person schema for Nur Rahmat Hidayat.
 */
export function getPersonSchema() {
  const allSkills = Array.from(
    new Set([
      ...toolsIWorkWith,
      ...skillsByCategory.flatMap((category) => category.skills),
      "Full Stack Development",
      "Enterprise ERP Systems (iDempiere)",
      "Kubernetes & CloudNativePG",
      "Applied AI & RAG Pipelines",
      "On-Device Edge ML (TensorFlow Lite)",
      "IoT & Embedded Telemetry (ESP32)",
    ])
  );

  const credentials = certificateGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.name,
      credentialCategory: "certificate",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: group.organization,
      },
      url: item.credentialUrl,
      description: item.description,
    }))
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#nur-rahmat`,
    name: author.name,
    legalName: author.legalName,
    alternateName: [
      "Nur Rahmat Hidayat",
      "neurrochmat",
      "Nur Rahmat Full Stack Developer",
      "Nur Rahmat ERP Kubernetes Engineer",
    ],
    url: siteUrl,
    image: `${siteUrl}/images/profile-main.jpg`,
    jobTitle: author.role,
    email: `mailto:${email}`,
    description: author.summary,
    homeLocation: {
      "@type": "Place",
      name: author.location,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    affiliation: {
      "@type": "EducationalOrganization",
      name: author.college,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Semarang",
        addressRegion: "Central Java",
        addressCountry: "ID",
      },
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack & Systems Engineer",
      occupationLocation: {
        "@type": "AdministrativeArea",
        name: author.fullLocation,
      },
      skills: toolsIWorkWith,
    },
    sameAs: [social.github, social.linkedin],
    knowsAbout: allSkills,
    hasCredential: credentials,
  };
}

/**
 * Returns canonical WebSite schema.
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Nur Rahmat Hidayat",
    alternateName: ["Nur Rahmat Hidayat Portfolio", "neurrochmat"],
    url: siteUrl,
    description:
      "Product-minded full stack developer building decoupled web platforms, Kubernetes-hosted systems, and applied AI in Indonesia.",
    inLanguage: "en-US",
    publisher: {
      "@id": `${siteUrl}/#nur-rahmat`,
    },
  };
}

/**
 * Returns ProfilePage schema for author and portfolio pages.
 */
export function getProfilePageSchema(options?: {
  url?: string;
  name?: string;
  description?: string;
}) {
  const pageUrl = options?.url || siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profilepage`,
    url: pageUrl,
    name: options?.name || "Nur Rahmat Hidayat — Portfolio & Profile",
    headline: author.headline,
    description: options?.description || author.summary,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    mainEntity: {
      "@id": `${siteUrl}/#nur-rahmat`,
    },
  };
}

/**
 * Returns SoftwareApplication schema for interactive craft showcase components.
 */
export function getSoftwareApplicationSchema(component: CraftComponent) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/components/${component.slug}#software`,
    name: component.name,
    headline: component.tagline,
    description: component.description,
    url: `${siteUrl}/components/${component.slug}`,
    applicationCategory: "DesignApplication",
    applicationSubCategory: component.categoryLabel,
    operatingSystem: "Web Browser",
    softwareRequirements: component.dependencies.join(", "),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#nur-rahmat`,
      name: author.name,
      url: siteUrl,
    },
    creator: {
      "@type": "Person",
      "@id": `${siteUrl}/#nur-rahmat`,
      name: author.name,
    },
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    inLanguage: "en-US",
  };
}

/**
 * Returns CreativeWork + SoftwareApplication case study schema for project detail pages.
 */
export function getProjectCaseStudySchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${siteUrl}/projects/${project.slug}#casestudy`,
    name: `${project.title} — ${project.headline}`,
    headline: project.headline,
    description: project.seoDescription,
    url: `${siteUrl}/projects/${project.slug}`,
    mainEntityOfPage: `${siteUrl}/projects/${project.slug}`,
    image: `${siteUrl}${project.hero}`,
    inLanguage: "en-US",
    articleSection: project.category.join(", "),
    keywords: project.technologies.join(", "),
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#nur-rahmat`,
      name: author.name,
      jobTitle: author.role,
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}/#nur-rahmat`,
      name: author.name,
      url: siteUrl,
    },
    about: {
      "@type": "SoftwareApplication",
      name: project.title,
      description: project.summary,
      applicationCategory: "WebApplication",
      applicationSubCategory: project.category.join(", "),
      operatingSystem: "Web Browser",
      url: project.demo || project.source,
      sameAs: project.source,
      author: {
        "@type": "Person",
        "@id": `${siteUrl}/#nur-rahmat`,
        name: author.name,
      },
    },
  };
}

/**
 * Returns BreadcrumbList schema for hierarchical navigation trails.
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
