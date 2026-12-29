import { assetPath } from "@/lib/site-config";

export interface InsightLink {
  label: string;
  href: string;
}

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  linkAfter?: {
    prefix: string;
    anchor: string;
    href: string;
    suffix: string;
  };
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  directAnswer: string;
  primaryTargetPath: string;
  primaryTargetLabel: string;
  coverImage: string;
  coverAlt: string;
  sections: InsightSection[];
  relatedPaths: InsightLink[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "why-seo-fails-without-web-engineering",
    category: "Growth Stack",
    readTime: "6 min read",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-20",
    title: "Why SEO Campaigns Stall Without In-House Web Engineering",
    seoTitle: "Why SEO Fails Without Web Engineering | Grow Zari",
    seoDescription:
      "Why splitting web development and SEO across two separate agencies stalls rankings, slows technical fixes, and wastes months of retainer budget.",
    excerpt:
      "Most failing SEO retainers are not short on blog posts or spreadsheets. They are stuck waiting on a separate developer to fix crawlability, speed, and page architecture.",
    directAnswer:
      "SEO stalls without web engineering because technical crawlability, server-side HTML rendering, Core Web Vitals, canonical handling, and conversion UX live inside the codebase. When an SEO agency can only send PDF tickets to an outside developer, critical fixes sit untouched for months while content and link budgets leak equity.",
    primaryTargetPath: "/growth-stack",
    primaryTargetLabel: "the unified Grow Zari Growth Stack",
    coverImage: assetPath("/assets/insights/seo-web-engineering.jpg"),
    coverAlt:
      "Layered web engineering and technical search architecture visual in midnight navy and emerald",
    sections: [
      {
        heading: "The handoff gap between dev shops and marketing agencies",
        paragraphs: [
          "A typical mid-sized business hires one vendor to build a website and another vendor six months later to run search engine optimization. The first vendor gets paid on launch day, optimizes for visual presentation in a staging demo, and hands over a heavy theme full of nested scripts, unindexed filter URLs, and inconsistent headings.",
          "The second vendor inherits that codebase and delivers a 60-page audit recommending faster mobile rendering, clean schema markup, fewer redirects, and restructured category templates. Because the marketing team cannot touch the repository, those tickets enter a slow backlog — often competing against product updates or incurring extra hourly quotes.",
        ],
        linkAfter: {
          prefix: "That exact bottleneck is why we built ",
          anchor: "SEO-first web development",
          href: "/services/web-development",
          suffix:
            " and search strategy under one roof instead of treating code and growth as unrelated contracts.",
        },
      },
      {
        heading: "Four technical layers that decide whether content can rank",
        paragraphs: [
          "Before another article is commissioned, four engineering foundations determine whether Google and AI retrieval systems can cleanly interpret and surface your commercial pages.",
        ],
        bullets: [
          "Initial HTML rendering: Core copy, H1/H2 structure, canonical tags, and internal links must arrive cleanly in the server response rather than relying on delayed client-side JavaScript.",
          "Crawl budget & parameter hygiene: E-commerce filters, duplicate tag archives, and staging subdomains divert crawling away from pages that actually earn enquiries.",
          "Mobile performance budgets: Uncompressed hero imagery, layout shifts, and oversized font payloads hurt both rankings and mobile conversion rates on slower connections.",
          "Structured data consistency: Connected Organization, Service, BreadcrumbList, and FAQPage JSON-LD drawn directly from page data instead of overlapping plugins.",
        ],
      },
      {
        heading: "When SEO also requires conversion design changes",
        paragraphs: [
          "Driving relevant impressions to a poorly structured commercial page produces traffic reports with flat phone calls. If a service page buries its offer, fails to state geographic coverage, or forces mobile visitors to hunt for an enquiry path, higher rankings barely move revenue.",
          "Working side by side lets design changes land in the same sprint as content and heading updates — fixing search relevance and buyer action at the same time.",
        ],
        linkAfter: {
          prefix: "Our ",
          anchor: "web design and conversion architecture",
          href: "/services/web-design",
          suffix:
            " process locks H1–H3 semantic roles and mobile enquiry paths before engineering begins.",
        },
      },
      {
        heading: "How to tell if your current site needs fixes or a rebuild",
        paragraphs: [
          "Rebuilding from scratch is not always the right answer. If your existing site runs a clean CMS, keeps TTFB reasonable, and lets developers ship canonicals and schema cleanly, incremental technical fixes deliver faster return than a migration.",
          "A rebuild becomes the lower-cost option when page-builder bloat blocks basic Core Web Vitals targets, URL structures cannot be controlled, or every minor landing-page change requires fragile workarounds.",
        ],
        linkAfter: {
          prefix: "If you are unsure which path applies, inspect how our ",
          anchor: "technical and semantic SEO service",
          href: "/services/seo",
          suffix:
            " evaluates existing codebases before recommending a redesign.",
        },
      },
    ],
    relatedPaths: [
      { label: "The Growth Stack", href: "/growth-stack" },
      { label: "SEO-First Web Development", href: "/services/web-development" },
      { label: "Search Engine Optimization", href: "/services/seo" },
      { label: "Grow Zari Home", href: "/" },
    ],
  },
  {
    slug: "direct-booking-seo-for-trekking-companies",
    category: "Travel & Trekking",
    readTime: "7 min read",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-22",
    title: "How Trekking Companies Build Direct Enquiries Without Relying on OTAs",
    seoTitle: "Direct-Booking SEO for Trekking Companies | Grow Zari",
    seoDescription:
      "A practical blueprint for Kathmandu and international trekking operators combining itinerary UX, semantic route SEO, local trust, and trail video proof.",
    excerpt:
      "Lessons from ongoing Kathmandu trekking partnerships on structuring route pages, local credibility, and authentic trail footage to earn direct organic enquiries.",
    directAnswer:
      "Trekking companies reduce marketplace commission dependence by combining fast, structured itinerary pages with semantic route clusters (covering season, difficulty, permits, and cost), verifiable local Google Business Profile credibility, and short real-trail videos that prove operational safety before a traveller submits an enquiry.",
    primaryTargetPath: "/industries/travel-and-trekking",
    primaryTargetLabel: "travel and trekking growth stack",
    coverImage: assetPath("/assets/insights/trekking-direct-seo.jpg"),
    coverAlt:
      "Trekkers hiking a sunlit Himalayan mountain ridge trail in Nepal",
    sections: [
      {
        heading: "Why itinerary pages behave like high-stakes product pages",
        paragraphs: [
          "International travellers booking a Himalayan trek spend weeks comparing operators across dozens of tabs. They check altitude profiles, realistic acclimatization days, permit inclusions, guide credentials, and clear pricing boundaries before filling out a form.",
          "Sites that hide essential logistics behind vague brochure copy — or load 4MB uncompressed gallery photos on every day-by-day block — lose both Google trust and impatient mobile readers.",
        ],
        linkAfter: {
          prefix: "See how our ",
          anchor: "travel and trekking playbook",
          href: "/industries/travel-and-trekking",
          suffix:
            " connects itinerary engineering directly with international search demand.",
        },
      },
      {
        heading: "Connect supporting guides upward to commercial treks",
        paragraphs: [
          "Most trekking blogs publish disconnected posts like 'Best Time to Visit Nepal' that gather passive traffic with zero structural connection to commercial Everest, Annapurna, or Manaslu itineraries.",
          "In a clean hub-and-spoke layout, supporting route articles cover specific planning questions — permits, packing, acclimatization, side-trips, and weather windows — and link contextually early in the body straight to the matching commercial itinerary page.",
        ],
      },
      {
        heading: "Pair written trust with real trail video",
        paragraphs: [
          "Text guarantees about experienced guides sound identical on every operator's website. A crisp 35-second reel shot on the actual trail — showing guide briefings, teahouse conditions, or real terrain — answers unspoken safety doubts immediately.",
          "Embedding lightweight, compressed video clips with WebP poster frames keeps page load fast while giving both itinerary pages and Instagram/TikTok feeds durable proof assets.",
        ],
        linkAfter: {
          prefix: "Our ",
          anchor: "video editing team",
          href: "/services/video-editing",
          suffix:
            " prepares multi-ratio cuts optimized for both social feeds and fast-loading web embeds.",
        },
      },
      {
        heading: "Measure enquiries honestly — separate from confirmed bookings",
        paragraphs: [
          "In our named Kathmandu partnerships — including Nepal Intrepid Treks (39 reported monthly organic-search enquiries) and Heaven Himalaya (56 reported monthly organic-search enquiries) — we explicitly track inbound organic enquiries without pretending every enquiry becomes a paid departure.",
          "Seasonality, flight pricing, and response speed inside your sales inbox all influence close rates. Clean measurement separates SEO's job (qualified organic demand) from sales operations (closing the trek).",
        ],
        linkAfter: {
          prefix: "You can inspect original unedited dashboard captures and limits on our ",
          anchor: "documented case studies page",
          href: "/case-studies",
          suffix: ".",
        },
      },
    ],
    relatedPaths: [
      { label: "Travel & Trekking Industry", href: "/industries/travel-and-trekking" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Video Editing", href: "/services/video-editing" },
      { label: "Grow Zari Home", href: "/" },
    ],
  },
  {
    slug: "local-seo-and-website-architecture-for-hvac-plumbing",
    category: "Local Trades",
    readTime: "6 min read",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-23",
    title: "Website Architecture and Local SEO for HVAC and Plumbing Contractors",
    seoTitle: "Local SEO & Web Architecture for HVAC & Plumbing | Grow Zari",
    seoDescription:
      "How HVAC and plumbing contractors win direct Map Pack and emergency calls with fast click-to-call sites, distinct service pages, and zero doorway spam.",
    excerpt:
      "Urgent home-service buyers do not browse ten pages before calling. Structure your trade site, Google Business Profile, and ads around speed, clarity, and real local coverage.",
    directAnswer:
      "HVAC and plumbing contractors capture more direct calls by separating high-margin services onto dedicated pages, keeping mobile phone numbers immediately clickable on sub-1.5-second pages, optimizing Google Business Profile categories and real reviews, and avoiding copy-paste city doorway pages.",
    primaryTargetPath: "/industries/hvac",
    primaryTargetLabel: "local HVAC growth stack",
    coverImage: assetPath("/assets/insights/hvac-plumbing-local-seo.jpg"),
    coverAlt:
      "Home service technician inspecting a modern residential HVAC system at dusk",
    sections: [
      {
        heading: "Why one 'Services' page loses high-margin calls",
        paragraphs: [
          "Contractors often list furnace repair, AC installation, ductless mini-splits, drain cleaning, and sewer replacement as bullet points on a single generic page. Search engines struggle to match that catch-all page to urgent, high-ticket queries.",
          "Splitting core services into focused pages — each answering pricing factors, response areas, equipment brands, licensing, and common failure symptoms — matches exact homeowner intent cleanly.",
        ],
        linkAfter: {
          prefix: "Compare how we separate ",
          anchor: "local HVAC strategies",
          href: "/industries/hvac",
          suffix:
            " from urgent trade demand on our plumbing page below.",
        },
      },
      {
        heading: "Keep emergency mobile UX ruthlessly simple",
        paragraphs: [
          "A homeowner facing a leaking water heater or dead air conditioner in mid-July checks three things within five seconds: do you serve my area, are you open and licensed, and how do I tap to call right now.",
          "Oversized carousels, chat popups that block the screen, and slow scripts push urgent buyers right back to the Map Pack results list.",
        ],
        linkAfter: {
          prefix: "Explore our dedicated ",
          anchor: "local plumbing growth playbook",
          href: "/industries/plumbing",
          suffix:
            " for click-to-call emergency layout standards.",
        },
      },
      {
        heading: "Skip mass-generated city doorway pages",
        paragraphs: [
          "Spinning out 40 nearly identical city pages with only the town name swapped creates thin duplicate content that fails to stand out — and risks eroding overall domain quality.",
          "Focus instead on genuine core service hubs, accurate Google Business Profile categories, consistent citations, and grounded neighborhood pages backed by real jobs, photos, and honest customer review themes.",
        ],
      },
      {
        heading: "Coordinate seasonal ads with organic Map Pack building",
        paragraphs: [
          "During extreme heat or cold spikes, targeted paid search ensures your dispatch phone rings while local SEO compounds steadily. Clean negative-keyword lists prevent budget from bleeding into DIY tutorials, parts shoppers, or out-of-radius towns.",
        ],
        linkAfter: {
          prefix: "See how our ",
          anchor: "holistic digital marketing team",
          href: "/services/digital-marketing",
          suffix:
            " coordinates urgent paid search alongside long-term local SEO.",
        },
      },
    ],
    relatedPaths: [
      { label: "Local HVAC", href: "/industries/hvac" },
      { label: "Local Plumbing", href: "/industries/plumbing" },
      { label: "Holistic Digital Marketing", href: "/services/digital-marketing" },
      { label: "Grow Zari Home", href: "/" },
    ],
  },
  {
    slug: "how-to-measure-organic-revenue-without-vanity-metrics",
    category: "Measurement",
    readTime: "5 min read",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-26",
    title: "How to Measure Organic Growth Without Vanity Metrics or Misleading Charts",
    seoTitle: "Measuring Organic Growth Without Vanity Metrics | Grow Zari",
    seoDescription:
      "A sequential measurement model keeping Search Console clicks, analytics sessions, inbound enquiries, and closed revenue clearly separated.",
    excerpt:
      "Rising impressions with flat enquiries is not a win, and unlabelled screenshots prove nothing. Here is the clean sequential order we use across Grow Zari reporting.",
    directAnswer:
      "To measure organic growth honestly, track metrics in sequential order: crawl and index coverage, impressions, distinct queries, average position, click-through rate, analytics sessions, qualified enquiries, and finally confirmed sales or revenue. Never equate impressions with clicks, Search Console clicks with sessions, or enquiries with closed bookings.",
    primaryTargetPath: "/case-studies",
    primaryTargetLabel: "Grow Zari documented case studies",
    coverImage: assetPath("/assets/insights/organic-revenue-measurement.jpg"),
    coverAlt:
      "Abstract translucent emerald and cobalt growth curve representing organic search measurement",
    sections: [
      {
        heading: "Track search metrics in strict sequential order",
        paragraphs: [
          "Search performance rarely jumps straight to revenue overnight. Healthy campaigns move through observable layers: indexed commercial pages first, broader impressions next, distinct buyer queries, CTR and click gains, qualified website sessions, inbound enquiries, and closed sales.",
          "Reading those layers out of order causes bad decisions — for example, celebrating a 200% jump in informational impressions that never generate a single commercial click.",
        ],
        linkAfter: {
          prefix: "You can see how this disclosure standard is applied across real client records on our ",
          anchor: "case studies ledger",
          href: "/case-studies",
          suffix: ".",
        },
      },
      {
        heading: "Why mismatched screenshot windows distort conclusions",
        paragraphs: [
          "A six-month summer window compared against a three-month off-season window makes almost any chart look dramatic. Honest reporting uses matched date lengths, states whether brand queries were excluded, and notes seasonality or overlapping paid campaigns plainly.",
          "When matched baseline exports are missing, we label the gap openly rather than filling in an invented percentage.",
        ],
      },
      {
        heading: "Keep attribution owned by the client",
        paragraphs: [
          "Every business should own its Google Search Console property, GA4 account, Google Business Profile, ad accounts, and website repository. Agency-owned dashboards make switching difficult and obscure raw data.",
        ],
        linkAfter: {
          prefix: "Learn more about our team standards on the ",
          anchor: "Grow Zari about page",
          href: "/about",
          suffix: " or review independent client feedback before planning a project.",
        },
      },
    ],
    relatedPaths: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Client Reviews", href: "/reviews" },
      { label: "Search Engine Optimization", href: "/services/seo" },
      { label: "Grow Zari Home", href: "/" },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
