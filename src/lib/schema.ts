import { siteConfig } from "./site-config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const FOUNDER_ID = `${siteConfig.url}/#founder`;
const AGENCY_ID = `${siteConfig.url}/#agency`;

export function buildGlobalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: siteConfig.name,
        url: `${siteConfig.url}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}${siteConfig.logo}`,
          width: 1024,
          height: 172,
        },
        image: `${siteConfig.url}${siteConfig.logo}`,
        foundingDate: siteConfig.foundingDate,
        description: siteConfig.description,
        founder: { "@id": FOUNDER_ID },
        email: siteConfig.contact.email,
        telephone: "+9779866735560",
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.countryCode,
        },
        sameAs: [
          siteConfig.founder.consultancyUrl,
          siteConfig.socials.linkedin,
          siteConfig.socials.facebook,
          siteConfig.socials.instagram,
          siteConfig.socials.x,
          siteConfig.socials.tiktok,
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: siteConfig.founder.name,
        jobTitle: siteConfig.founder.role,
        description:
          "Founder & CEO of Grow Zari and Semantic SEO & AI Search Optimization specialist based in Kathmandu, Nepal.",
        url: `${siteConfig.url}/about`,
        worksFor: { "@id": ORG_ID },
        email: siteConfig.contact.email,
        telephone: "+9779866735560",
        sameAs: [
          siteConfig.founder.consultancyUrl,
          siteConfig.socials.linkedin,
          siteConfig.socials.facebook,
          siteConfig.socials.instagram,
          siteConfig.socials.x,
          siteConfig.socials.tiktok,
        ],
        award: [
          "AI SEO Content Writing Winner (2025) — SEO Conference Nepal",
        ],
        knowsAbout: [
          "Semantic SEO",
          "Technical SEO",
          "Topical Authority",
          "AI Search Optimization",
          "Web Development",
          "Conversion Architecture",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": AGENCY_ID,
        name: `${siteConfig.name} — IT & Digital Marketing`,
        url: `${siteConfig.url}/`,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        parentOrganization: { "@id": ORG_ID },
        founder: { "@id": FOUNDER_ID },
        email: siteConfig.contact.email,
        telephone: "+9779866735560",
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.countryCode,
        },
        areaServed: siteConfig.markets.map((name) => ({
          "@type": "Country",
          name,
        })),
        knowsAbout: [
          "Web Design",
          "Web Development",
          "Mobile App Development",
          "Search Engine Optimization",
          "Digital Marketing",
          "Social Media Marketing",
          "Video Editing",
        ],
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item:
        item.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  slug,
  category,
}: {
  name: string;
  description: string;
  slug: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/services/${slug}#service`,
    name,
    description,
    serviceType: category,
    url: `${siteConfig.url}/services/${slug}`,
    provider: { "@id": AGENCY_ID },
    areaServed: siteConfig.markets.map((m) => ({
      "@type": "Country",
      name: m,
    })),
  };
}

export function buildIndustryPageSchema({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/industries/${slug}#webpage`,
    name,
    description,
    url: `${siteConfig.url}/industries/${slug}`,
    isPartOf: { "@id": WEBSITE_ID },
    about: {
      "@type": "Service",
      name: `IT & Marketing Growth Stack for ${name}`,
      provider: { "@id": AGENCY_ID },
    },
  };
}

export function buildArticleSchema({
  title,
  description,
  slug,
  publishedAt,
  updatedAt,
  category,
}: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}/insights/${slug}#article`,
    headline: title,
    description,
    articleSection: category,
    datePublished: publishedAt,
    dateModified: updatedAt,
    url: `${siteConfig.url}/insights/${slug}`,
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: `${siteConfig.url}/insights/${slug}`,
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: `${siteConfig.url}${path}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${siteConfig.url}${item.path}`,
        name: item.name,
        description: item.description,
      })),
    },
  };
}
