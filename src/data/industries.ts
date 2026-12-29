export interface IndustryItem {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  regionFocus: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroLead: string;
  geoAnswer: string;
  primaryGoal: string;
  bottlenecks: { title: string; detail: string }[];
  recommendedStack: {
    serviceSlug: string;
    role: string;
    rationale: string;
  }[];
  roadmap: {
    window: string;
    title: string;
    items: string[];
  }[];
  kpis: { metric: string; meaning: string }[];
  relatedCaseStudyIds: string[];
  faqs: { question: string; answer: string }[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "travel-and-trekking",
    index: "01",
    name: "Travel & Trekking",
    shortName: "Travel & Trekking",
    regionFocus: "Nepal, Himalayan operators & international adventure brands",
    seoTitle: "Travel & Trekking Web Development, SEO & Video | Grow Zari",
    seoDescription:
      "Direct-booking websites, destination and itinerary SEO, local trust signals, and trail video editing for travel and trekking companies in Nepal and worldwide.",
    heroHeadline:
      "Direct bookings built around itinerary architecture, international search, and real trail proof.",
    heroLead:
      "Relying solely on third-party marketplaces or referrals caps margin. We engineer fast itinerary websites, map international trek-route search demand, and edit authentic destination footage that turns researchers into direct enquiries.",
    geoAnswer:
      "Grow Zari builds integrated IT and marketing systems for travel and trekking companies, combining custom fast itinerary websites, technical and semantic SEO across destination and route clusters, Google Business Profile trust signals in Kathmandu or home hubs, and short-form video editing from real trail footage to increase direct organic enquiries.",
    primaryGoal: "Direct organic trek & tour enquiries",
    bottlenecks: [
      {
        title: "Heavy marketplace commissions & referral dependence",
        detail:
          "Without steady organic demand across commercial trek queries, operators surrender margin to aggregators and face unpredictable off-season gaps.",
      },
      {
        title: "Slow, copy-pasted itinerary pages",
        detail:
          "Heavy page-builder themes overloaded with uncompressed gallery images stall on international mobile connections and fail to structure routes clearly for Google or AI search.",
      },
      {
        title: "Missing proof connecting destination to operator",
        detail:
          "Travellers comparing Himalayan routes check safety credentials, real guides, route specificity, and recent trail videos before sending an enquiry.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-development",
        role: "Booking & itinerary foundation",
        rationale:
          "Fast, mobile-first trek templates with clean URL hierarchy, structured day-by-day itineraries, altitude/cost tables, and reliable enquiry forms.",
      },
      {
        serviceSlug: "seo",
        role: "Destination & route demand",
        rationale:
          "Semantic mapping across main treks, seasonal guides, permit/difficulty clusters, internal links, and local Kathmandu GBP credibility.",
      },
      {
        serviceSlug: "video-editing",
        role: "Trail & guide proof",
        rationale:
          "Turn raw guide clips into crisp vertical reels and itinerary-page embeds showing real terrain, logistics, and safety standards.",
      },
      {
        serviceSlug: "social-media-marketing",
        role: "International discovery",
        rationale:
          "Consistent Instagram, TikTok, and YouTube Shorts packaging connecting seasonal demand straight back to your trek pages.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Route Audit & Enquiry Baseline",
        items: [
          "Audit existing itinerary URLs, cannibalized trek pages, image speed, and Search Console demand.",
          "Map international query clusters (e.g., EBC, Annapurna, Manaslu, luxury, solo, seasonal windows).",
          "Fix enquiry-form friction, WhatsApp routing, and tracking baseline.",
        ],
      },
      {
        window: "Months 2–3",
        title: "Template Rebuild & Cluster Execution",
        items: [
          "Ship fast itinerary layouts with clear inclusions, FAQ schema, and logical internal links.",
          "Optimize Google Business Profile, reviews, and local-to-global entity signals.",
          "Begin publishing supporting route guides and edited trail video assets.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Seasonal Expansion & Direct Pipeline",
        items: [
          "Expand high-margin private, niche, and shoulder-season itineraries backed by search data.",
          "Review enquiries by route and market — keeping enquiries distinct from confirmed bookings.",
          "Repurpose top seasonal reels across paid retargeting and email follow-up.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Organic trek enquiries",
        meaning: "Direct form, email, and WhatsApp enquiries attributed to organic search — tracked separately from confirmed departures.",
      },
      {
        metric: "Non-brand itinerary impressions",
        meaning: "Visibility across route, season, difficulty, and duration queries in US, UK, EU, AU, and regional search.",
      },
      {
        metric: "Mobile LCP & enquiry completion",
        meaning: "Page load speed on slow international mobile networks and percentage of itinerary visitors reaching enquiry.",
      },
    ],
    relatedCaseStudyIds: ["nepal-intrepid-treks", "heaven-himalaya"],
    faqs: [
      {
        question: "Do you have real experience with Kathmandu trekking agencies?",
        answer:
          "Yes. Travel and trekking is our most documented sector, including ongoing named partnerships with Nepal Intrepid Treks (39 reported monthly organic-search enquiries) and Heaven Himalaya (56 reported monthly organic-search enquiries), alongside work with Namaste Hiking Trek and other Himalayan operators.",
      },
      {
        question: "Can you fix our existing WordPress trekking site without rebuilding?",
        answer:
          "Often yes. If your theme allows clean speed fixes, URL stabilization, and structured itinerary content, we optimize it in place. We recommend a custom rebuild only when bloated plugins or unfixable template speed hold back bookings.",
      },
      {
        question: "Do you guarantee peak-season booking numbers?",
        answer:
          "No. Trekking enquiries respond strongly to seasonality, flight costs, weather, and market competition. We build durable search and conversion infrastructure and report enquiry volume and measurement limits plainly.",
      },
    ],
  },
  {
    slug: "ecommerce",
    index: "02",
    name: "E-Commerce",
    shortName: "E-Commerce",
    regionFocus: "D2C stores, specialty retail & B2B commerce (Global & Nepal)",
    seoTitle: "E-Commerce Web Development, SEO & Growth | Grow Zari",
    seoDescription:
      "High-speed storefronts, faceted category SEO, product structured data, paid acquisition, and retention apps for D2C and B2B e-commerce brands.",
    heroHeadline:
      "Category architecture and fast storefronts engineered to lower paid CAC.",
    heroLead:
      "When paid ad costs climb, stores without clean category SEO and fast mobile product pages lose margin on every order. We connect technical storefront engineering, intent-led category architecture, product video creatives, and retention.",
    geoAnswer:
      "Grow Zari helps D2C and B2B e-commerce stores compound organic revenue by pairing fast storefront development with faceted-navigation control, intent-mapped category architecture, Product structured data, performance ad video editing, and optional mobile loyalty apps.",
    primaryGoal: "Non-brand organic revenue & lower blended CAC",
    bottlenecks: [
      {
        title: "Index bloat from uncontrolled filters & variants",
        detail:
          "Thousands of parameter URLs for size, color, and price waste crawl budget and dilute authority away from commercial category pages.",
      },
      {
        title: "Thin category pages disconnected from buyer queries",
        detail:
          "Stores chase broad product names while skipping attribute-based category clusters and comparison content that buyers actually search before purchasing.",
      },
      {
        title: "Slow mobile PDPs & weak creative refresh",
        detail:
          "Heavy scripts hurt checkout completion rates while ad accounts stall without fresh product-focused video variations.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-development",
        role: "Storefront speed & crawl control",
        rationale:
          "Clean Shopify/headless/custom storefront tuning, canonical and filter handling, fast mobile PDPs, and clean Product schema.",
      },
      {
        serviceSlug: "seo",
        role: "Category & intent architecture",
        rationale:
          "Rebuild collection hierarchy around real search attributes, connect buying guides internally to collections, and clean up index bloat.",
      },
      {
        serviceSlug: "digital-marketing",
        role: "Shopping, search & retention",
        rationale:
          "Coordinate Google Shopping feeds, Meta retargeting, email flows, and blended CAC reporting alongside organic growth.",
      },
      {
        serviceSlug: "video-editing",
        role: "Product & UGC ad cuts",
        rationale:
          "Fast-turnaround product demo reels and multiple opening hooks for Meta, TikTok, and PDP conversion.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Crawl, Speed & Revenue Audit",
        items: [
          "Audit index bloat, duplicate variants, filter parameters, canonicals, and mobile checkout friction.",
          "Map top-margin collections against commercial Search Console queries.",
          "Verify GA4 e-commerce purchase tracking and feed hygiene.",
        ],
      },
      {
        window: "Months 2–3",
        title: "Category Rebuild & Technical Fixes",
        items: [
          "Deploy canonical/noindex rules for low-value parameters and fix slow PDP scripts.",
          "Launch intent-mapped collection copy, FAQs, and internal links from supporting guides.",
          "Refresh Shopping feeds and core retargeting video creatives.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Compound Collection Authority & LTV",
        items: [
          "Expand seasonal and attribute-driven collections backed by real conversion data.",
          "Introduce retention flows or mobile loyalty builds once repeat purchase rate justifies it.",
          "Track organic revenue, non-brand clicks, and blended acquisition efficiency.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Non-brand organic revenue & orders",
        meaning: "Analytics revenue from non-branded category and product search entries, tracked against matched baseline windows.",
      },
      {
        metric: "Crawl & index efficiency",
        meaning: "Share of crawled URLs that are revenue-bearing collections and products rather than parameter duplicates.",
      },
      {
        metric: "Blended CAC & PDP conversion rate",
        meaning: "Combined paid + organic cost to acquire a paying customer alongside mobile checkout completion.",
      },
    ],
    relatedCaseStudyIds: ["ecommerce-intent-architecture"],
    faqs: [
      {
        question: "Do you work with Shopify, WooCommerce, and custom Next.js storefronts?",
        answer:
          "Yes. We optimize existing Shopify and WooCommerce stores directly for crawl control, speed, and category architecture, and engineer custom Next.js storefronts when catalog complexity demands it.",
      },
      {
        question: "Do you build e-commerce mobile apps too?",
        answer:
          "Yes, when repeat purchase volume justifies app maintenance. Our mobile app engineering connects directly to your existing catalog and checkout backend.",
      },
      {
        question: "How do you distinguish Search Console clicks from store revenue?",
        answer:
          "We never treat Search Console clicks as sales. GSC tracks search visibility and query clicks; GA4 and store order records track sessions, conversion rate, and revenue.",
      },
    ],
  },
  {
    slug: "saas-and-ai",
    index: "03",
    name: "SaaS & AI Companies",
    shortName: "SaaS & AI",
    regionFocus: "B2B SaaS, developer tools & AI products (Global)",
    seoTitle: "SaaS & AI Web Engineering, SEO & GEO | Grow Zari",
    seoDescription:
      "Fast SaaS marketing sites, programmatic and comparison SEO, AI search citation visibility (GEO), and product walkthrough videos for software teams.",
    heroHeadline:
      "Marketing infrastructure built for how software buyers research, compare, and prompt.",
    heroLead:
      "Software buyers now evaluate tools across Google comparisons, documentation, LinkedIn, and AI assistants before ever booking a demo. We pair developer-grade marketing sites with entity clarity, bottom-funnel SEO, and crisp product videos.",
    geoAnswer:
      "Grow Zari partners with SaaS and AI companies to ship fast, developer-ready marketing websites, bottom-of-funnel use-case and comparison SEO architecture, AI search visibility (AEO/GEO) built on clear entity documentation, and concise product walkthrough video editing tied to demo and trial pipeline.",
    primaryGoal: "Qualified trials, demos & AI search citations",
    bottlenecks: [
      {
        title: "Invisible inside AI-generated recommendations",
        detail:
          "Even products ranking on page one miss citations in ChatGPT, Perplexity, and Google AI Overviews when documentation and entity relationships lack clear, verifiable structure.",
      },
      {
        title: "Marketing sites bottled up in engineering sprints",
        detail:
          "Waiting weeks on core product engineers to ship a landing page, comparison table, or schema update stalls growth experiments.",
      },
      {
        title: "Top-of-funnel traffic without pipeline fit",
        detail:
          "Generic glossary articles inflate sessions while failing to connect problems, integrations, and competitor comparisons to actual demos.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-development",
        role: "Fast marketing & docs layer",
        rationale:
          "Next.js marketing sites with component libraries, programmatic comparison templates, clean schema graphs, and independent publishing speed.",
      },
      {
        serviceSlug: "seo",
        role: "Entity, BOFU & AI visibility",
        rationale:
          "Build integration, use-case, and alternative clusters alongside verifiable third-party corroboration and structured knowledge bases.",
      },
      {
        serviceSlug: "video-editing",
        role: "Product demos & launch cuts",
        rationale:
          "Crisp UI walkthroughs, founder product updates, and feature launch clips embedded on landing pages and LinkedIn.",
      },
      {
        serviceSlug: "digital-marketing",
        role: "High-intent capture & retargeting",
        rationale:
          "Pair organic comparisons with tightly scoped Google search and LinkedIn retargeting measured against qualified demos.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Entity, Funnel & Site Architecture Audit",
        items: [
          "Audit technical rendering, docs indexation, AI crawler accessibility, and existing demo attribution.",
          "Map bottom-of-funnel categories: use cases, industries, integrations, and honest comparisons.",
          "Define target prompt sets and baseline visibility across AI search platforms.",
        ],
      },
      {
        window: "Months 2–3",
        title: "Commercial Pages & Knowledge Structure",
        items: [
          "Ship clean marketing templates, structured comparison hubs, and clear entity definitions.",
          "Publish source-supported knowledge base pages designed for both human readers and LLM retrieval.",
          "Produce tight product walkthrough clips for key landing pages.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Authority & Pipeline Expansion",
        items: [
          "Build third-party mentions, review-directory consistency, and original benchmark content.",
          "Track branded search lift, observed AI citations (with logged dates/prompts), and qualified demo conversions.",
          "Iterate messaging based on real sales-call objections.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Qualified demos & trial signups",
        meaning: "ICP-matched product enquiries or trials entering CRM from organic and assisted search journeys.",
      },
      {
        metric: "Logged AI citation observations",
        meaning: "Documented mentions across defined prompts, platforms, and dates — never vague percentages.",
      },
      {
        metric: "Branded & category search demand",
        meaning: "Growth in non-brand commercial query impressions alongside brand-name search volume.",
      },
    ],
    relatedCaseStudyIds: ["b2b-saas-ai-discovery", "finance-publisher-topical-authority"],
    faqs: [
      {
        question: "Can you work alongside our existing product engineering team?",
        answer:
          "Yes. We frequently own the marketing site repository or deploy cleanly on a dedicated subdomain/CMS so your product engineers stay focused on the core application.",
      },
      {
        question: "Can you guarantee our SaaS will be cited by ChatGPT or Perplexity?",
        answer:
          "No. LLM outputs change continuously and depend on prompt phrasing and retrieval sources. We optimize entity clarity, crawlable factual documentation, and third-party corroboration, then monitor defined prompt sets transparently.",
      },
      {
        question: "Do you handle white-label SaaS SEO or engineering support?",
        answer:
          "Yes. We partner with international agencies (including teams in Portugal, the UK, and the US) for specialist semantic SEO, technical audits, and web builds.",
      },
    ],
  },
  {
    slug: "b2b-and-manufacturing",
    index: "04",
    name: "B2B & Manufacturing",
    shortName: "B2B & Manufacturing",
    regionFocus: "Industrial suppliers, exporters, wholesalers & B2B services",
    seoTitle: "B2B & Manufacturing Websites, SEO & Lead Gen | Grow Zari",
    seoDescription:
      "Searchable product spec catalogs, RFQ portals, technical B2B SEO, and multi-channel demand generation for manufacturers and industrial suppliers.",
    heroHeadline:
      "Turn static PDF spec sheets into searchable RFQ engines.",
    heroLead:
      "Procurement engineers search by exact part spec, material, tolerance, compliance standard, and application. Locking that information inside outdated brochure sites and non-crawlable PDFs hands inbound RFQs directly to distributors.",
    geoAnswer:
      "Grow Zari helps B2B and manufacturing companies modernize outdated brochure websites into fast, searchable digital catalogs with HTML specification pages, structured RFQ workflows, technical keyword and entity SEO, and LinkedIn or paid search demand capture aimed at procurement teams.",
    primaryGoal: "Qualified RFQs & distributor enquiries",
    bottlenecks: [
      {
        title: "Critical specs trapped in PDF downloads",
        detail:
          "Buyers searching exact material grades, certifications, or industrial applications rarely land on buried PDFs, and mobile procurement review is painful.",
      },
      {
        title: "Weak RFQ flow & zero lead qualification",
        detail:
          "Generic 'Contact Us' forms miss quantity, spec sheet, timeline, and delivery-region fields, forcing sales teams to chase unqualified messages.",
      },
      {
        title: "Over-reliance on trade shows & offline brokers",
        detail:
          "Long B2B buying cycles require ongoing digital proof, clear certifications, and searchable technical documentation year-round.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-development",
        role: "Searchable catalog & RFQ portal",
        rationale:
          "Structured HTML product/application catalogs with fast filters, downloadable datasheets paired with crawlable HTML tables, and smart RFQ forms.",
      },
      {
        serviceSlug: "seo",
        role: "Technical & application SEO",
        rationale:
          "Map product lines, industries served, material standards, and buyer-intent queries across regional and export markets.",
      },
      {
        serviceSlug: "web-design",
        role: "Industrial credibility & UX",
        rationale:
          "Clean, uncluttered technical tables, certification visibility, factory/process documentation, and effortless mobile comparison.",
      },
      {
        serviceSlug: "digital-marketing",
        role: "High-intent B2B capture",
        rationale:
          "Exact-match Google Ads and LinkedIn outreach retargeting buyers who view high-value spec pages.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Catalog Inventory & Buyer Mapping",
        items: [
          "Audit existing product pages, PDFs, certifications, and export-market search terms.",
          "Interview sales team on recurring procurement questions and RFQ disqualifiers.",
          "Architect searchable taxonomy: product type, material, industry, and compliance standard.",
        ],
      },
      {
        window: "Months 2–3",
        title: "Spec Templates & RFQ Flow Launch",
        items: [
          "Build crawlable HTML specification pages alongside clean PDF download buttons.",
          "Deploy qualified RFQ forms routed straight to sales email or CRM.",
          "Clean technical SEO issues, schema, and regional targeting signals.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Export Reach & Demand Compounding",
        items: [
          "Publish application guides, comparison notes, and process video walk-throughs.",
          "Run targeted search and LinkedIn retargeting around highest-margin lines.",
          "Track qualified RFQs by product line and geography.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Qualified RFQs submitted",
        meaning: "Enquiries meeting minimum order, geography, or technical fit criteria — separate from general spam messages.",
      },
      {
        metric: "Technical spec query impressions",
        meaning: "Search visibility across part numbers, materials, standards, and industrial application terms.",
      },
      {
        metric: "Datasheet & RFQ conversion rate",
        meaning: "Share of organic technical visitors downloading specs or initiating a quote conversation.",
      },
    ],
    relatedCaseStudyIds: ["finance-publisher-topical-authority", "b2b-saas-ai-discovery"],
    faqs: [
      {
        question: "We already have hundreds of PDF spec sheets — do we have to rewrite everything?",
        answer:
          "No. We structure key technical data into crawlable HTML summary tables while keeping the original PDF downloadable for engineers who prefer offline files.",
      },
      {
        question: "Can you build B2B websites targeting export buyers across US, UK, and EU markets?",
        answer:
          "Yes. We structure regional compliance notes, shipping/export details, currency-neutral quote paths, and international SEO signals for cross-border manufacturing and wholesale brands.",
      },
      {
        question: "Do you understand longer B2B sales cycles?",
        answer:
          "Yes. Rather than judging campaigns solely on week-one impulse clicks, we measure spec engagement, qualified RFQs, sales-accepted enquiries, and assisted pipeline.",
      },
    ],
  },
  {
    slug: "hvac",
    index: "05",
    name: "Local HVAC",
    shortName: "Local HVAC",
    regionFocus: "Heating, cooling & air-quality contractors (US, UK, AU & regional)",
    seoTitle: "HVAC Website Design, Local SEO & Paid Leads | Grow Zari",
    seoDescription:
      "Fast click-to-call HVAC websites, Google Map Pack and service-area SEO, seasonal ad campaigns, and trust-first video for heating and cooling contractors.",
    heroHeadline:
      "Built for homeowners searching 'AC repair near me' at 2 PM in July.",
    heroLead:
      "Emergency HVAC calls go to the contractor who shows up in the Map Pack, loads in under a second on a phone, and shows clear licensing and reviews. We build the mobile website, local SEO architecture, and seasonal campaigns together.",
    geoAnswer:
      "Grow Zari builds high-speed, click-to-call websites, Google Business Profile and Map Pack optimization, non-spam service-area SEO pages, and seasonal paid search campaigns specifically for local HVAC contractors. Every phone click, form request, and service page is wired to track booked jobs rather than vanity traffic.",
    primaryGoal: "Booked repair, maintenance & install calls",
    bottlenecks: [
      {
        title: "Paying aggregator fees & expensive emergency clicks",
        detail:
          "Weak organic Map Pack presence forces contractors to overpay for shared lead-gen platforms and peak-summer Google Ads clicks.",
      },
      {
        title: "Slow mobile sites with buried phone numbers",
        detail:
          "Homeowners dealing with a broken furnace or AC will not scroll through stock banner sliders to find a dispatch number or service hours.",
      },
      {
        title: "Thin copy-paste city pages that fail to rank",
        detail:
          "Swapping only city names across 40 identical pages creates doorway-page risk without proving real local jobs, equipment expertise, or neighborhood coverage.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-design",
        role: "Click-to-call emergency UX",
        rationale:
          "Mobile-first headers with persistent dispatch number, licensing badges, financing clarity, and 3-field service booking forms.",
      },
      {
        serviceSlug: "seo",
        role: "Map Pack & service-area SEO",
        rationale:
          "GBP category hygiene, review request workflows, distinct service pages (AC, furnace, heat pumps, IAQ), and grounded local area pages.",
      },
      {
        serviceSlug: "digital-marketing",
        role: "Seasonal search & retargeting",
        rationale:
          "Target urgent repair terms during peak heat/cold spikes and tune-up/replacement offers during shoulder seasons.",
      },
      {
        serviceSlug: "video-editing",
        role: "Field trust & homeowner clips",
        rationale:
          "Short technician clips explaining warning signs, filter maintenance, and replacement transparency to lift conversion and brand recall.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Local Audit, Tracking & Quick UX Fixes",
        items: [
          "Audit GBP categories, citations, review themes, local competitors, and call-tracking gaps.",
          "Fix mobile click-to-call visibility, service hours, emergency CTAs, and page speed.",
          "Separate core repair, maintenance, and replacement pages cleanly.",
        ],
      },
      {
        window: "Months 2–3",
        title: "Service & Neighborhood Architecture",
        items: [
          "Build genuine service pages with local proof, FAQs, brands serviced, and structured LocalBusiness schema.",
          "Launch authentic post-job review workflows and GBP post cadence.",
          "Align seasonal Google Ads landing pages to cut wasted DIY or out-of-area clicks.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Shoulder-Season Demand & Margin Shift",
        items: [
          "Expand high-margin heat pump, ductless mini-split, and replacement content ahead of peak season.",
          "Track call-button clicks separately from verified booked service calls.",
          "Reinvest savings from lower wasted ad spend into high-margin install keywords.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Verified service calls & bookings",
        meaning: "Distinct inbound calls and booking forms from local search and GBP — never conflated with raw website visits.",
      },
      {
        metric: "Google Map Pack & local service visibility",
        meaning: "Presence across target zip codes and core repair/install queries rather than a single office-pin check.",
      },
      {
        metric: "Cost per qualified HVAC lead",
        meaning: "Blended acquisition cost across peak emergency months and shoulder-season tune-up campaigns.",
      },
    ],
    relatedCaseStudyIds: ["heaven-himalaya"],
    faqs: [
      {
        question: "Do you handle US, UK, and Australian local HVAC contractors from Kathmandu?",
        answer:
          "Yes. Our team works across time zones serving US, UK, German, Australian, Portuguese, and Nepali markets. Strategy, site builds, GBP architecture, and ad management run asynchronously with scheduled live check-ins.",
      },
      {
        question: "Will you build 50 duplicate city pages to game local search?",
        answer:
          "No. Mass copy-paste city pages rarely hold rankings and weaken domain trust. We focus on core services and genuine service-area hubs backed by real work details, FAQs, and local proof.",
      },
      {
        question: "Can we distinguish GBP call clicks from completed calls?",
        answer:
          "Yes. Google profile metrics report call-button taps, not answered calls. We pair profile reporting with clean call-tracking numbers and dispatch log reviews where available.",
      },
    ],
  },
  {
    slug: "plumbing",
    index: "06",
    name: "Local Plumbing",
    shortName: "Local Plumbing",
    regionFocus: "Emergency, residential & commercial plumbers (US, UK, AU & regional)",
    seoTitle: "Plumbing Website Design, Local SEO & Calls | Grow Zari",
    seoDescription:
      "Fast emergency plumbing websites, Google Business Profile and neighborhood Local SEO, call tracking, and short trust videos to win direct local jobs.",
    heroHeadline:
      "Win urgent plumbing calls without handing half the job margin to lead brokers.",
    heroLead:
      "When a pipe bursts or a water heater fails, homeowners call one of the first three trustworthy plumbers they see on mobile. We engineer fast local sites, clean Google Maps presence, and tight emergency search campaigns focused on real phone calls.",
    geoAnswer:
      "Grow Zari builds fast, trust-first websites, local Google Business Profile and Map Pack SEO, high-intent emergency paid search campaigns, and short technician trust videos for residential and commercial plumbing companies. The stack connects urgent local discovery directly to tracked phone calls and booked jobs.",
    primaryGoal: "Direct emergency & high-ticket plumbing jobs",
    bottlenecks: [
      {
        title: "Shared lead brokers selling one job to five plumbers",
        detail:
          "Relying on aggregators turns urgent repairs into a price race while building zero owned search equity for your brand.",
      },
      {
        title: "Poor mobile trust when urgency is highest",
        detail:
          "Missing license numbers, vague service areas, slow load times, and broken booking forms cause stressed homeowners to tap Back immediately.",
      },
      {
        title: "Missing coverage on high-margin jobs",
        detail:
          "Many plumbing sites only mention 'general plumbing' and skip dedicated pages for sewer line repair, hydro-jetting, trenchless work, and tankless water heaters.",
      },
    ],
    recommendedStack: [
      {
        serviceSlug: "web-design",
        role: "Trust-first emergency mobile UX",
        rationale:
          "Instant load, sticky tap-to-call button, transparent dispatch hours, license credentials, and real local review highlights.",
      },
      {
        serviceSlug: "seo",
        role: "Local Map Pack & high-ticket pages",
        rationale:
          "Dedicated pages for emergency, drain cleaning, leak detection, water heaters, and sewer lines — paired with GBP optimization and local citations.",
      },
      {
        serviceSlug: "digital-marketing",
        role: "Urgent search & call campaigns",
        rationale:
          "Tightly filtered Google Ads focused on real service zips, excluding DIY queries, job-seekers, and low-value parts searches.",
      },
      {
        serviceSlug: "video-editing",
        role: "Quick technician trust clips",
        rationale:
          "Short 30-second job walk-throughs and homeowner tips edited for Google Business Profile, Facebook, and service pages.",
      },
    ],
    roadmap: [
      {
        window: "Month 1",
        title: "Dispatch Path, GBP & Competitor Audit",
        items: [
          "Inspect Google Business Profile categories, NAP consistency, review velocity, and nearby competitor gaps.",
          "Streamline mobile header, click-to-call routing, license/insurance proof, and speed bottlenecks.",
          "Audit paid search waste (DIY queries, wrong cities, broad matches).",
        ],
      },
      {
        window: "Months 2–3",
        title: "High-Margin Service Architecture",
        items: [
          "Build dedicated pages for emergency repairs, drain/sewer, leak detection, and water heater installs.",
          "Implement LocalBusiness/Plumber schema, structured service FAQs, and clean internal linking.",
          "Deploy consistent post-job SMS/link review requests without fake incentives.",
        ],
      },
      {
        window: "Months 4–6+",
        title: "Local Footprint & Call Efficiency",
        items: [
          "Expand grounded service-area coverage around verified job neighborhoods.",
          "Track organic calls, paid calls, and booked ticket types separately.",
          "Use winning field clips to lift conversion rates across both GBP and landing pages.",
        ],
      },
    ],
    kpis: [
      {
        metric: "Direct qualified plumbing calls",
        meaning: "Inbound calls and urgent requests from organic search and Google Maps without aggregator sharing.",
      },
      {
        metric: "High-ticket service impressions",
        meaning: "Local search visibility for water heaters, repiping, sewer lines, and emergency leak detection.",
      },
      {
        metric: "Review consistency & response rate",
        meaning: "Steady authentic customer reviews mentioning actual neighborhoods and completed plumbing services.",
      },
    ],
    relatedCaseStudyIds: ["nepal-intrepid-treks"],
    faqs: [
      {
        question: "Why split Plumbing and HVAC into separate strategies?",
        answer:
          "Even when one contractor offers both trades, homeowner search intent, seasonality, equipment terms, and Map Pack competitors differ sharply. Separate page structures and tracking keep relevance strong for both trades.",
      },
      {
        question: "How fast can a plumbing website load on mobile?",
        answer:
          "We engineer lightweight local trade websites targeting sub-1.5-second Largest Contentful Paint on mobile so urgent callers reach your phone button immediately instead of bouncing.",
      },
      {
        question: "Do you set up fake reviews or keyword-stuffed business names?",
        answer:
          "No. Both violate Google Business Profile policies and risk suspension. We build compliant categories, authentic post-job review requests, and accurate local entity signals.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
