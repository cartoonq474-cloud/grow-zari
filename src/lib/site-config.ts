export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://growzari.com"
).replace(/\/$/, "");

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(
  /\/$/,
  ""
);

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export const siteConfig = {
  name: "Grow Zari",
  legalName: "Grow Zari",
  tagline: "IT Engineering & Search-Led Growth",
  description:
    "Grow Zari builds SEO-first websites, mobile apps, search visibility, digital marketing, social media, and video systems under one team for Nepal and global markets.",
  url: SITE_URL,
  logo: "/assets/growzari-logo.png",
  foundedYear: "2026",
  foundingDate: "2026-01",
  location: {
    city: "Kathmandu",
    region: "Bagmati Province",
    country: "Nepal",
    countryCode: "NP",
    label: "Kathmandu, Nepal",
    coverageLabel: "Serving Nepal & Global Markets",
  },
  contact: {
    email: "bishaloli610@gmail.com",
    phoneDisplay: "+977 9866735560",
    phoneHref: "tel:+9779866735560",
    whatsappHref:
      "https://wa.me/9779866735560?text=Hello%20Grow%20Zari%2C%20I%20would%20like%20to%20discuss%20a%20website%20or%20marketing%20project.",
    mapsUrl: "https://share.google/eQ9mw8XJ1rij3xkbZ",
  },
  founder: {
    name: "Bishal Oli",
    role: "Founder & CEO",
    title: "Semantic SEO, AI Search & Growth Systems Strategist",
    experienceStart: 2022,
    consultancyUrl: "https://www.seoexpertkathmandu.com/",
    portrait: assetPath("/assets/bishal-founder.webp"),
    aboutPhoto: assetPath("/assets/bishal-about.webp"),
    speakingPhoto: assetPath("/assets/bishal-speaking.webp"),
    conferencePhoto: assetPath("/assets/bishal-conference.webp"),
    closeUpPhoto: assetPath("/assets/bishal-why-close-up.webp"),
    closingPhoto: assetPath("/assets/bishal-closing.webp"),
  },
  markets: [
    "Nepal",
    "United States",
    "United Kingdom",
    "Germany",
    "Australia",
    "Portugal",
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/seo-expert-nepal-bishal-oli/",
    facebook: "https://www.facebook.com/bishaloliseo",
    instagram: "https://www.instagram.com/bishaloli_77/",
    x: "https://x.com/OliBishal95189",
    tiktok: "https://www.tiktok.com/@bishaloli602",
    googleBusiness: "https://share.google/eQ9mw8XJ1rij3xkbZ",
  },
  reviewProfiles: {
    google: "https://share.google/eQ9mw8XJ1rij3xkbZ",
    trustpilot: "",
    provenExpert: "",
    linkedin: "https://www.linkedin.com/in/seo-expert-nepal-bishal-oli/",
    facebook: "https://www.facebook.com/bishaloliseo",
  },
  metrics: [
    {
      value: "4+",
      label: "Years in SEO & digital marketing",
      note: "Active since 2022",
    },
    {
      value: "100+",
      label: "Projects completed",
      note: "Across local & global sectors",
    },
    {
      value: "6",
      label: "Primary markets served",
      note: "NP · US · UK · DE · AU · PT",
    },
    {
      value: "5.0 / 5",
      label: "Verified Google rating",
      note: "6 unedited GBP reviews",
    },
  ],
} as const;

export const IT_SERVICE_NAV = [
  {
    slug: "web-design",
    label: "Web Design",
    desc: "Conversion architecture & UI systems",
  },
  {
    slug: "web-development",
    label: "Web Development",
    desc: "Fast, crawlable production builds",
  },
  {
    slug: "mobile-app-development",
    label: "Mobile App Development",
    desc: "iOS, Android & cross-platform apps",
  },
] as const;

export const MARKETING_SERVICE_NAV = [
  {
    slug: "seo",
    label: "Search Engine Optimization",
    desc: "Technical, semantic, local & AI search",
  },
  {
    slug: "digital-marketing",
    label: "Holistic Digital Marketing",
    desc: "Organic, paid search, CRO & attribution",
  },
  {
    slug: "social-media-marketing",
    label: "Social Media Marketing",
    desc: "Distribution, authority & community",
  },
  {
    slug: "video-editing",
    label: "Video Editing",
    desc: "Reels, product demos & ad creatives",
  },
] as const;

export const INDUSTRY_NAV = [
  { slug: "travel-and-trekking", label: "Travel & Trekking" },
  { slug: "ecommerce", label: "E-Commerce" },
  { slug: "saas-and-ai", label: "SaaS & AI Companies" },
  { slug: "b2b-and-manufacturing", label: "B2B & Manufacturing" },
  { slug: "hvac", label: "Local HVAC" },
  { slug: "plumbing", label: "Local Plumbing" },
] as const;
