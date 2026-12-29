export type ServiceTrack = "it-engineering" | "marketing-growth";

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
  output: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  track: ServiceTrack;
  trackLabel: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroLead: string;
  geoAnswer: string;
  pairingTitle: string;
  pairingBody: string;
  pairingHighlights: { label: string; detail: string }[];
  deliverables: ServiceDeliverable[];
  processSteps: ServiceProcessStep[];
  connectedServiceSlugs: string[];
  targetIndustrySlugs: string[];
  featuredCaseStudyId: string;
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-design",
    index: "01",
    name: "Web Design & Conversion Architecture",
    shortName: "Web Design",
    track: "it-engineering",
    trackLabel: "IT & Engineering",
    category: "Web Design",
    seoTitle: "Web Design & Conversion Architecture | Grow Zari",
    seoDescription:
      "Commercial web design structured for search intent, mobile speed, and direct enquiries. Built alongside SEO and engineering teams at Grow Zari.",
    heroHeadline:
      "Interfaces built around buyer decisions, not decorative templates.",
    heroLead:
      "A visual redesign that breaks search intent or hides enquiry paths costs revenue. We design page structures, typography systems, and mobile flows together with SEO strategists and developers from day one.",
    geoAnswer:
      "Grow Zari provides conversion-focused web design for businesses in Nepal and global markets. Unlike standalone design studios, every wireframe and UI system is planned around semantic heading hierarchy, search intent, Core Web Vitals budgets, and clear enquiry paths so pages rank cleanly and convert organic visitors into leads.",
    pairingTitle: "Why web design cannot sit apart from SEO and development",
    pairingBody:
      "Most agency redesigns fail after launch because designers prioritize visual sliders and oversized hero blocks while stripping out text hierarchy, internal links, and mobile tap targets. Our web designers work inside the same specification sheet as our web development engineers and search engine optimization leads.",
    pairingHighlights: [
      {
        label: "Heading & semantic hierarchy",
        detail:
          "Every section layout defines exact H1, H2, and H3 roles before a single Figma frame is approved.",
      },
      {
        label: "Performance-safe components",
        detail:
          "Fonts, hero image aspect ratios, and media slots are budgeted upfront to keep Largest Contentful Paint fast on mobile data.",
      },
      {
        label: "Intent-matched enquiry paths",
        detail:
          "Commercial pages match the buyer's stage — booking quotes for trekking, RFQ specs for B2B, and click-to-call headers for HVAC and plumbing.",
      },
    ],
    deliverables: [
      {
        title: "Information Architecture & Wireframes",
        detail:
          "Page hierarchies, navigation limits, and internal linking maps aligned with how buyers compare options.",
      },
      {
        title: "Design Token & Component System",
        detail:
          "Documented color, spacing, type scale, and button states built to hand straight into production code without guesswork.",
      },
      {
        title: "Mobile-First Commercial Templates",
        detail:
          "Dedicated layouts for service pages, industry landing pages, product categories, itineraries, and pricing tables.",
      },
      {
        title: "Conversion Path & Form Design",
        detail:
          "Low-friction enquiry forms, click-to-call headers, WhatsApp routing, and trust placement validated against real user objections.",
      },
      {
        title: "Accessibility & Readability Audit",
        detail:
          "WCAG contrast compliance, keyboard focus states, legible measure widths, and clear tap targets across screen sizes.",
      },
      {
        title: "Developer-Ready Handoff Specs",
        detail:
          "Responsive breakpoints, hover/active states, image crop guidance, and zero-CLS layout dimensions.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Audit & Buyer Mapping",
        detail:
          "Review existing analytics, Search Console queries, drop-off points, and competitor layouts.",
        output: "Site map & intent brief",
      },
      {
        step: "02",
        title: "Structural Wireframing",
        detail:
          "Block out content depth, heading hierarchy, internal link placements, and CTA order in low fidelity.",
        output: "Approved wireframes",
      },
      {
        step: "03",
        title: "Visual System & UI",
        detail:
          "Apply brand tokens, typography, custom diagrams, and responsive mobile variants for core templates.",
        output: "Design system & screens",
      },
      {
        step: "04",
        title: "Engineering QA",
        detail:
          "Review staging builds pixel-by-pixel against spacing, contrast, font loading, and layout shift checks.",
        output: "Launch-verified interface",
      },
    ],
    connectedServiceSlugs: ["web-development", "seo", "digital-marketing"],
    targetIndustrySlugs: [
      "travel-and-trekking",
      "ecommerce",
      "saas-and-ai",
      "hvac",
      "plumbing",
    ],
    featuredCaseStudyId: "nepal-intrepid-treks",
    faqs: [
      {
        question: "Do you redesign existing websites without losing Google rankings?",
        answer:
          "Yes. Before designing new templates, we inventory indexed URLs, traffic-bearing pages, headings, and internal links. URL migrations and 301 redirect maps are agreed with our SEO and web development leads before anything goes live.",
      },
      {
        question: "Can we hire Grow Zari for web design only if we already have developers?",
        answer:
          "Yes. We deliver documented Figma files, design tokens, and SEO hierarchy specs your internal developers can implement, and we can stay on to review the staging build before launch.",
      },
      {
        question: "What makes your web design approach different from template agencies?",
        answer:
          "We do not drop client copy into bloated multipurpose themes. Layouts are built around real commercial copy, search intent, Core Web Vitals budgets, and clear enquiry paths for your industry.",
      },
      {
        question: "How long does a typical web design phase take?",
        answer:
          "A focused 5-to-12-page marketing site usually takes 2 to 4 weeks for architecture, wireframes, and final UI templates, depending on feedback speed and how quickly real copy and imagery are available.",
      },
    ],
  },
  {
    slug: "web-development",
    index: "02",
    name: "SEO-First Web Development",
    shortName: "Web Development",
    track: "it-engineering",
    trackLabel: "IT & Engineering",
    category: "Web Development",
    seoTitle: "SEO-First Web Development & Engineering | Grow Zari",
    seoDescription:
      "Fast, crawlable Next.js, React, and custom web development engineered for Core Web Vitals, clean schema graphs, and organic lead generation.",
    heroHeadline:
      "Production websites engineered to be crawled, indexed, and converted.",
    heroLead:
      "Slow themes, client-side JavaScript bottlenecks, and broken redirects quietly block marketing spend. We build server-rendered, schema-ready websites and booking platforms that search engines read cleanly and customers trust.",
    geoAnswer:
      "Grow Zari delivers SEO-first web development using modern server-rendered stacks such as Next.js, TypeScript, and clean CMS architectures. Every build ships with semantic HTML, fast Core Web Vitals, structured JSON-LD graphs, dynamic sitemaps, clean redirect handling, and analytics instrumentation so SEO and paid marketing start from a stable foundation.",
    pairingTitle: "Why marketing depends on how your site is engineered",
    pairingBody:
      "Running search engine optimization or paid campaigns on top of a fragile theme wastes months waiting on outside developers for basic technical fixes. By handling web development and search strategy inside Grow Zari, crawlability, rendering, page speed, and conversion tracking are built into the repository from the first commit.",
    pairingHighlights: [
      {
        label: "Server-rendered HTML & clean URLs",
        detail:
          "Primary content, headings, internal links, and canonical tags arrive directly in initial HTML — never hidden behind slow client scripts.",
      },
      {
        label: "Built-in structured data",
        detail:
          "Connected Organization, Service, BreadcrumbList, FAQPage, and Article JSON-LD generated from typed data models instead of brittle plugins.",
      },
      {
        label: "Migration & redirect safety",
        detail:
          "Full URL mapping, automated status-code verification, and Search Console monitoring across redesigns, domain moves, or CMS migrations.",
      },
    ],
    deliverables: [
      {
        title: "Modern Frontend & Full-Stack Builds",
        detail:
          "Next.js, React, TypeScript, headless CMS, or hardened WordPress builds matched to your team's editing workflow.",
      },
      {
        title: "Core Web Vitals & Speed Engineering",
        detail:
          "Image format optimization, font subsetting, minimal client JavaScript, caching headers, and strict layout-shift budgets.",
      },
      {
        title: "Technical SEO Infrastructure",
        detail:
          "Dynamic XML sitemaps, robots controls, canonical logic, breadcrumb markup, llms.txt support, and clean 404/301 handling.",
      },
      {
        title: "Booking, Catalog & RFQ Systems",
        detail:
          "Trekking itinerary builders, faceted e-commerce catalogs, interactive SaaS pages, and searchable B2B specification libraries.",
      },
      {
        title: "Analytics & Lead Attribution Setup",
        detail:
          "GA4, Search Console, call-click tracking, form event tagging, and CRM/email routing wired cleanly with consent discipline.",
      },
      {
        title: "Deployment & Ongoing Maintenance",
        detail:
          "Version-controlled CI/CD deployment on Vercel or cloud infrastructure, security headers, backups, and uptime monitoring.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical Specification",
        detail:
          "Select the right stack, CMS schema, URL structure, integrations, and performance budget before writing code.",
        output: "Architecture & redirect plan",
      },
      {
        step: "02",
        title: "Component & CMS Build",
        detail:
          "Develop reusable accessible templates, typed metadata helpers, structured data modules, and validated lead forms.",
        output: "Working staging environment",
      },
      {
        step: "03",
        title: "SEO & Speed QA",
        detail:
          "Crawl staging pages for broken links, heading hierarchy, duplicate titles, schema validity, mobile UX, and field-speed budgets.",
        output: "Passed technical QA checklist",
      },
      {
        step: "04",
        title: "Launch & Post-Launch Watch",
        detail:
          "Deploy DNS cleanly, submit sitemaps, test forms end-to-end, and watch crawl errors and indexing during the first 30 days.",
        output: "Monitored production site",
      },
    ],
    connectedServiceSlugs: ["web-design", "seo", "mobile-app-development"],
    targetIndustrySlugs: [
      "travel-and-trekking",
      "ecommerce",
      "saas-and-ai",
      "b2b-and-manufacturing",
    ],
    featuredCaseStudyId: "ecommerce-intent-architecture",
    faqs: [
      {
        question: "Which web technologies do you build with?",
        answer:
          "For speed-critical marketing sites, SaaS websites, and custom portals we recommend Next.js with TypeScript and Tailwind CSS. When a client's team strongly prefers WordPress or Shopify for catalog editing, we build lightweight custom setups without bloated page builders.",
      },
      {
        question: "Can you fix technical SEO issues on our existing website instead of rebuilding?",
        answer:
          "Yes. If the underlying codebase is salvageable, we resolve rendering blocks, speed bottlenecks, index bloat, redirect chains, and tracking defects directly. We only recommend a rebuild when maintenance costs or structural limits outweigh incremental fixes.",
      },
      {
        question: "Will our team be able to edit pages and publish blog posts easily?",
        answer:
          "Yes. Every build defines a straightforward editing workflow—either a headless CMS, structured WordPress blocks, or Git-backed Markdown/MDX depending on how frequently your team publishes.",
      },
      {
        question: "How do you protect organic traffic during a redesign?",
        answer:
          "We benchmark existing Search Console URLs, keep high-performing URL paths wherever practical, map 1-to-1 301 redirects for every changed path, verify canonicals and robots rules on staging, and audit server logs and coverage immediately after launch.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    index: "03",
    name: "Mobile App Development",
    shortName: "Mobile App Development",
    track: "it-engineering",
    trackLabel: "IT & Engineering",
    category: "Mobile App Development",
    seoTitle: "Mobile App Development for iOS & Android | Grow Zari",
    seoDescription:
      "Cross-platform iOS and Android mobile apps built for repeat customers, bookings, loyalty, and field workflows — connected to your web and marketing stack.",
    heroHeadline:
      "Mobile applications tied directly to retention, bookings, and operations.",
    heroLead:
      "Acquiring a customer once through search or ads is expensive. When a repeat experience warrants an app — e-commerce loyalty, trek companion tools, SaaS companions, or technician dispatch — we build reliable mobile apps connected to your web platform.",
    geoAnswer:
      "Grow Zari builds iOS and Android mobile applications using cross-platform engineering (React Native / Flutter) and clean backend APIs. Every app shares data, user accounts, and analytics with your website and marketing funnel so acquisition campaigns, push retention, and repeat bookings operate from one system.",
    pairingTitle: "Why mobile apps need web discovery and retention marketing",
    pairingBody:
      "An app store listing alone rarely drives efficient customer acquisition. Organic search, landing pages, and video campaigns bring users into the web funnel first; the mobile app converts repeat usage, offline access, push notifications, and higher lifetime value. Building both inside one team avoids mismatched APIs and fragmented attribution.",
    pairingHighlights: [
      {
        label: "Shared web & app backend",
        detail:
          "One catalog, booking engine, or customer record powering both the SEO-indexed web app and the mobile experience.",
      },
      {
        label: "Deep linking & acquisition attribution",
        detail:
          "Universal Links and Android App Links connect organic search pages, QR codes, and social campaigns straight to the right in-app screen.",
      },
      {
        label: "Store & onboarding discipline",
        detail:
          "Clear App Store and Google Play metadata, fast first-run UX, and crash monitoring configured prior to public release.",
      },
    ],
    deliverables: [
      {
        title: "Product Scoping & Clickable Prototypes",
        detail:
          "Define core workflows, user roles, offline requirements, and MVP boundaries before full engineering starts.",
      },
      {
        title: "iOS & Android Cross-Platform Builds",
        detail:
          "Maintainable React Native or Flutter codebases sharing business logic while respecting native navigation and gestures.",
      },
      {
        title: "API & Database Integration",
        detail:
          "Secure authentication, payment gateways, booking calendars, inventory sync, and push-notification services.",
      },
      {
        title: "Deep Linking & Analytics",
        detail:
          "Screen-level event tracking, funnel drop-off logging, crash reporting, and web-to-app attribution links.",
      },
      {
        title: "App Store & Play Store Release",
        detail:
          "Submission packaging, privacy declarations, store screenshots, keyword optimization, and review follow-through.",
      },
      {
        title: "Post-Launch Support & Iterations",
        detail:
          "OS update compatibility, performance tuning, feature releases, and bug triage under an agreed retainer.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Feasibility",
        detail:
          "Verify whether a mobile app, progressive web app, or web portal best fits your retention and operational goals.",
        output: "Scoped MVP spec & timeline",
      },
      {
        step: "02",
        title: "UX Flows & API Design",
        detail:
          "Map core screens, offline states, auth flows, and backend contracts aligned with your existing website.",
        output: "Prototype & API schema",
      },
      {
        step: "03",
        title: "Iterative Engineering",
        detail:
          "Build in testable milestones with real-device previews across both iOS and Android throughout development.",
        output: "TestFlight & internal APK builds",
      },
      {
        step: "04",
        title: "Store Launch & Acquisition Sync",
        detail:
          "Ship to stores, configure deep links from web and social pages, and monitor stability and activation metrics.",
        output: "Live app & event dashboard",
      },
    ],
    connectedServiceSlugs: ["web-development", "web-design", "digital-marketing"],
    targetIndustrySlugs: ["ecommerce", "travel-and-trekking", "saas-and-ai"],
    featuredCaseStudyId: "b2b-saas-ai-discovery",
    faqs: [
      {
        question: "Should we build a native mobile app or improve our mobile website first?",
        answer:
          "If most customers discover you once through search or urgent local queries (such as HVAC or plumbing), a fast mobile website delivers much higher return first. Mobile apps make sense when repeat purchases, offline access, push notifications, or daily workflow logins drive real business value.",
      },
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. Using cross-platform frameworks like React Native or Flutter keeps both platforms in sync from one core codebase, lowering ongoing maintenance cost without giving up smooth native interaction.",
      },
      {
        question: "Can the mobile app connect to our existing website or CRM?",
        answer:
          "Yes. We integrate with REST/GraphQL APIs, Shopify/WooCommerce backends, booking systems, and CRMs so inventory, customer accounts, and bookings stay synchronized.",
      },
      {
        question: "Who owns the source code and store accounts?",
        answer:
          "You retain full ownership of the repository, backend infrastructure, Apple Developer account, and Google Play Console listing from the start of the project.",
      },
    ],
  },
  {
    slug: "seo",
    index: "04",
    name: "Search Engine Optimization & AI Search",
    shortName: "SEO & AI Search",
    track: "marketing-growth",
    trackLabel: "Marketing & Growth",
    category: "Search Engine Optimization",
    seoTitle: "Technical, Semantic, Local & AI SEO Services | Grow Zari",
    seoDescription:
      "Search Visibility Engineering across technical SEO, semantic topical authority, local Google Maps, and AI search citations — backed by Grow Zari web engineering.",
    heroHeadline:
      "Search visibility engineered from the codebase up to AI recommendations.",
    heroLead:
      "Publishing articles on a slow, disorganized website rarely produces revenue. We connect technical architecture, entity relationships, topical maps, local search, and AI-retrieval readiness to measurable enquiries and sales.",
    geoAnswer:
      "Grow Zari delivers technical SEO, semantic and entity-based content architecture, local Google Maps SEO, and AI search visibility (AEO/GEO) for Nepal and international markets. Because our developers sit on the same team, audit recommendations ship straight into production code rather than stalling inside a PDF backlog.",
    pairingTitle: "Why SEO stalls without in-house web development",
    pairingBody:
      "Independent SEO retainers frequently lose six months waiting for someone else's developer to fix canonicals, index bloat, slow templates, or broken internal linking. Because Grow Zari houses both SEO strategy and web development, technical issues get implemented directly and verified in Search Console.",
    pairingHighlights: [
      {
        label: "Technical & crawl engineering",
        detail:
          "Resolve indexing gaps, JS rendering barriers, faceted e-commerce bloat, redirect chains, and Core Web Vitals bottlenecks directly in code.",
      },
      {
        label: "Semantic & entity architecture",
        detail:
          "Build topical maps and deliberate internal linking so Google and LLMs understand exactly what your business sells and why it is credible.",
      },
      {
        label: "Local & international coverage",
        detail:
          "Google Business Profile and neighborhood service-area architecture for local trades, paired with multi-market strategy for Nepal, US, UK, DE, AU, and PT.",
      },
    ],
    deliverables: [
      {
        title: "Search Console & Technical Audits",
        detail:
          "Crawl coverage, index status, cannibalization checks, rendering audits, schema validation, and prioritized engineering tickets.",
      },
      {
        title: "Topical Maps & Intent Architecture",
        detail:
          "Structured hub-and-spoke site plans mapping commercial pages, comparison queries, and supporting articles without keyword overlap.",
      },
      {
        title: "Internal Linking & PageRank Sculpting",
        detail:
          "Contextually placed links, breadcrumb hierarchy, and anchor-text alignment connecting authority back to revenue pages.",
      },
      {
        title: "Local SEO & Google Business Profile",
        detail:
          "Accurate category setup, authentic review collection workflows, service-area landing pages, and citation hygiene for local demand.",
      },
      {
        title: "AI Search Visibility (AEO / GEO)",
        detail:
          "Entity disambiguation, concise source-supported answer blocks, structured data graphs, and third-party corroboration for ChatGPT, Perplexity, and Google AI results.",
      },
      {
        title: "Honest Commercial Reporting",
        detail:
          "Sequential tracking across indexation, impressions, distinct queries, clicks, enquiries, and revenue — keeping assumptions and limits transparent.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Baseline & Diagnostic",
        detail:
          "Inspect client-owned Search Console, analytics, site architecture, competitors, and current enquiry paths.",
        output: "Prioritized roadmap & baseline",
      },
      {
        step: "02",
        title: "Technical & Structural Fixes",
        detail:
          "Ship crawl, speed, canonical, schema, and URL-hierarchy improvements through Grow Zari developers or your in-house team.",
        output: "Verified production fixes",
      },
      {
        step: "03",
        title: "Content, Entities & Authority",
        detail:
          "Expand commercial and supporting topical clusters, connect internal links, and earn relevant editorial mentions.",
        output: "Connected topical network",
      },
      {
        step: "04",
        title: "Measure & Refine",
        detail:
          "Evaluate impressions, clicks, qualified enquiries, and seasonality against baseline to choose the next sprint.",
        output: "Monthly decision report",
      },
    ],
    connectedServiceSlugs: ["web-development", "web-design", "digital-marketing"],
    targetIndustrySlugs: [
      "travel-and-trekking",
      "ecommerce",
      "saas-and-ai",
      "b2b-and-manufacturing",
      "hvac",
      "plumbing",
    ],
    featuredCaseStudyId: "heaven-himalaya",
    faqs: [
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No. Search rankings depend on competition, site history, market demand, and search-engine systems nobody controls. We commit to a clear written scope, sound technical and semantic execution, and transparent commercial reporting.",
      },
      {
        question: "Do you offer free SEO audits?",
        answer:
          "No. Automated PDFs rarely reveal real constraints. Our audits involve manual Search Console, crawl, competitor, and conversion review, so scope and fees are agreed upfront after looking at your URL and goals.",
      },
      {
        question: "How long does it take to see measurable SEO progress?",
        answer:
          "Month 1 covers baseline audit and roadmap. Months 2–3 focus on shipping technical fixes and restructuring priority pages. Months 3–6 and beyond measure visibility shifts, qualified enquiries, and content expansion — exact pace depends on starting condition and competition.",
      },
      {
        question: "Can we hire Bishal Oli for strategy consultation only?",
        answer:
          "Yes. Businesses with their own developers and writers can engage strategy-only consultation (starting at NPR 40,000/month in Nepal; custom international scopes available), while teams needing full delivery use Grow Zari execution.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    index: "05",
    name: "Holistic Digital Marketing",
    shortName: "Digital Marketing",
    track: "marketing-growth",
    trackLabel: "Marketing & Growth",
    category: "Digital Marketing",
    seoTitle: "Holistic Digital Marketing & Demand Strategy | Grow Zari",
    seoDescription:
      "Connected organic search, paid acquisition, landing-page CRO, and revenue attribution planned around business economics rather than vanity clicks.",
    heroHeadline:
      "Paid demand, organic search, and landing pages working from one ledger.",
    heroLead:
      "Treating SEO, Google Ads, Meta Ads, and website conversion as separate vendors inflates acquisition cost and creates conflicting numbers. We coordinate demand capture across channels around qualified leads, bookings, and payback period.",
    geoAnswer:
      "Grow Zari delivers holistic digital marketing that aligns search engine optimization, Google and Meta paid campaigns, dedicated landing pages, conversion-rate optimization, and clean analytics attribution. Instead of optimizing isolated channel clicks, we tie spend and engineering effort directly to pipeline, bookings, and commercial return.",
    pairingTitle: "Why paid and organic marketing perform better on custom landing architecture",
    pairingBody:
      "Sending paid traffic to slow, generic homepages burns ad budget immediately. Because our marketers work directly with our web design, web development, and video editing teams, campaigns launch with dedicated fast landing pages, tested creative variations, and accurate event tracking from week one.",
    pairingHighlights: [
      {
        label: "Paid bridges while organic compounds",
        detail:
          "High-intent Google Ads and Local Service funnels capture urgent demand today (especially in HVAC, plumbing, and seasonal treks) while SEO reduces long-term cost per lead.",
      },
      {
        label: "Landing-page CRO loops",
        detail:
          "Insights from paid search terms and session behavior feed directly into commercial page copy, layout tests, and SEO priorities.",
      },
      {
        label: "De-duplicated attribution",
        detail:
          "Separating branded clicks, organic non-brand enquiries, paid conversions, and phone calls so you see what actually drives net new business.",
      },
    ],
    deliverables: [
      {
        title: "Full-Funnel Acquisition Strategy",
        detail:
          "Channel mix, budget pacing, and unit-economics targets tailored to your sales cycle and seasonal demand.",
      },
      {
        title: "Google Ads & Paid Search Management",
        detail:
          "High-intent search structuring, negative-keyword hygiene, local call campaigns, and Shopping feed optimization.",
      },
      {
        title: "Paid Social & Retargeting Campaigns",
        detail:
          "Meta, LinkedIn, and YouTube campaigns pairing fresh video creatives with conversion-focused landing pages.",
      },
      {
        title: "Dedicated Conversion Landing Pages",
        detail:
          "Fast, message-matched pages built inside your site architecture to maximize Quality Score and lead completion.",
      },
      {
        title: "Email & Lead-Nurture Flows",
        detail:
          "Follow-up sequences for long B2B, SaaS, and trekking inquiry cycles so generated leads do not go cold.",
      },
      {
        title: "Attribution & Executive Reporting",
        detail:
          "Clean monthly reporting distinguishing ad spend, platform claims, verified calls, form enquiries, and closed revenue where CRM data exists.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Unit Economics & Audit",
        detail:
          "Review margins, customer value, historical ad waste, tracking gaps, and landing-page conversion friction.",
        output: "Channel & tracking audit",
      },
      {
        step: "02",
        title: "Tracking & Landing Build",
        detail:
          "Fix event tracking, UTM conventions, call forwarding, and launch dedicated fast campaign landing pages.",
        output: "Verified funnel & pages",
      },
      {
        step: "03",
        title: "Campaign Launch & Creative Tests",
        detail:
          "Run disciplined search and social tests paired with custom edited video and static ad variations.",
        output: "Active multi-channel engine",
      },
      {
        step: "04",
        title: "Budget Reallocation & Compounding",
        detail:
          "Shift spend toward winning queries and creatives while rolling proven angles into organic SEO pages.",
        output: "Lower CAC over time",
      },
    ],
    connectedServiceSlugs: ["seo", "web-design", "video-editing", "social-media-marketing"],
    targetIndustrySlugs: [
      "ecommerce",
      "hvac",
      "plumbing",
      "b2b-and-manufacturing",
      "saas-and-ai",
    ],
    featuredCaseStudyId: "ecommerce-intent-architecture",
    faqs: [
      {
        question: "Should we invest in SEO or paid ads first?",
        answer:
          "If you need immediate inbound calls or seasonal bookings next week, targeted paid search covers the gap right away. Pairing it with technical and organic SEO builds an owned asset so you are not paying rent for every single click a year from now.",
      },
      {
        question: "Is ad spend included in Grow Zari management fees?",
        answer:
          "No. Media spend is paid directly from your own Google Ads or Meta Ads accounts so you retain full billing control, ownership of historical data, and complete spend transparency.",
      },
      {
        question: "Do you handle local service ads and call tracking for HVAC and plumbing?",
        answer:
          "Yes. We structure high-intent emergency and repair campaigns, local radius targeting, negative keyword filtering, and dynamic call attribution so spend targets actual booked jobs instead of DIY searches.",
      },
      {
        question: "How do you prevent double-counting leads across channels?",
        answer:
          "We keep platform-reported metrics separate from GA4, Search Console, and CRM/dashboard records, documenting attribution windows and overlap clearly in every report.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    index: "06",
    name: "Social Media Marketing & Distribution",
    shortName: "Social Media Marketing",
    track: "marketing-growth",
    trackLabel: "Marketing & Growth",
    category: "Social Media Marketing",
    seoTitle: "Social Media Marketing & Organic Distribution | Grow Zari",
    seoDescription:
      "Strategic social media marketing for brand credibility, demand generation, and distribution across LinkedIn, Instagram, TikTok, YouTube, and Facebook.",
    heroHeadline:
      "Social presence built for buyer trust and commercial distribution.",
    heroLead:
      "Posting generic holiday graphics does not sell trekking itineraries, software, or local services. We build editorial social calendars rooted in real field proof, founder insight, and short-form video that reinforces your search and sales funnel.",
    geoAnswer:
      "Grow Zari manages social media marketing across Instagram, TikTok, LinkedIn, Facebook, and YouTube Shorts. Rather than chasing empty likes, we plan content pillars around real product proof, customer questions, and destination or field footage — integrating social distribution with SEO branded search and paid retargeting.",
    pairingTitle: "How social media compounds SEO and conversion rates",
    pairingBody:
      "Modern buyers rarely convert on the first Google click. They search your brand name, open Instagram or LinkedIn, watch short clips, and check whether real people stand behind the site. Pairing social media marketing with our video editing and SEO teams turns every article, case study, and field moment into recognizable brand authority.",
    pairingHighlights: [
      {
        label: "Branded search & AI corroboration",
        detail:
          "Consistent profiles, active authority posts, and named proof strengthen third-party signals that support both organic trust and AI discovery.",
      },
      {
        label: "Platform-native adaptation",
        detail:
          "B2B insight carousels and founder narratives for LinkedIn; visual proof and short-form discovery for Instagram, TikTok, and YouTube Shorts.",
      },
      {
        label: "Funnel-ready creative feedback",
        detail:
          "Topics that earn saves, replies, and DMs organically get prioritized for website FAQ pages, video ads, and commercial landing sections.",
      },
    ],
    deliverables: [
      {
        title: "Channel & Content-Pillar Strategy",
        detail:
          "Select the 2–3 platforms where your buyers actually evaluate options, with clear topic ratios across proof, education, and offers.",
      },
      {
        title: "Editorial Calendar & Copywriting",
        detail:
          "Research-led captions, hooks, LinkedIn posts, carousels, and campaign arcs written in your brand's natural voice — never generic templates.",
      },
      {
        title: "Short-Form Reels & Visual Packaging",
        detail:
          "Coordinated directly with our video editing desk for consistent pacing, captions, thumbnails, and brand typography.",
      },
      {
        title: "Profile Optimization & Bio Architecture",
        detail:
          "Clear positioning, tracked landing links, highlight curation, and consistent NAP/entity alignment across platforms.",
      },
      {
        title: "Community & DM Routing",
        detail:
          "Reply workflows and handover checklists so high-intent comments and inbox questions turn into qualified calls or bookings.",
      },
      {
        title: "Performance Review & Iteration",
        detail:
          "Monthly tracking focused on reach quality, profile clicks, saves, DM enquiries, and branded search lift.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Audience & Proof Audit",
        detail:
          "Audit current profiles, review competitor messaging, and catalogue real raw footage, team stories, and customer questions.",
        output: "Channel & voice brief",
      },
      {
        step: "02",
        title: "Pillar & Batch Planning",
        detail:
          "Plan monthly themes, recording prompts for your team, and repackaging workflows from long-form web articles and case studies.",
        output: "Approved monthly calendar",
      },
      {
        step: "03",
        title: "Production & Scheduling",
        detail:
          "Edit reels, design editorial carousels, write copy, and publish consistently at platform-appropriate formats and cadences.",
        output: "Live cross-channel cadence",
      },
      {
        step: "04",
        title: "Signal Review & Amplification",
        detail:
          "Double down on top-retention hooks, feed winning creatives into paid retargeting, and track assisted site enquiries.",
        output: "Monthly retention report",
      },
    ],
    connectedServiceSlugs: ["video-editing", "digital-marketing", "seo"],
    targetIndustrySlugs: [
      "travel-and-trekking",
      "ecommerce",
      "saas-and-ai",
      "plumbing",
      "hvac",
    ],
    featuredCaseStudyId: "nepal-intrepid-treks",
    faqs: [
      {
        question: "Do we need to film footage ourselves?",
        answer:
          "Raw phone clips from your team — trek guides on the trail, technicians explaining a repair, founders answering buyer questions — almost always outperform stock footage. We give you simple 2-minute filming prompts and handle all editing, captions, and packaging.",
      },
      {
        question: "Which platforms do you prioritize for B2B vs. travel and local trades?",
        answer:
          "Travel, trekking, and e-commerce prioritize Instagram, TikTok, YouTube Shorts, and Facebook. SaaS, AI, and B2B manufacturing focus heavily on LinkedIn and YouTube. HVAC and plumbing combine Facebook, Instagram, YouTube, and Google Business Profile posts.",
      },
      {
        question: "Does social media directly replace SEO?",
        answer:
          "No. Social feeds decay within days, whereas strong SEO pages compound enquiries for years. We run social to build immediate trust, capture demand, and amplify your search assets — not replace them.",
      },
      {
        question: "Do you handle paid social boosting too?",
        answer:
          "Yes, when included in a Holistic Digital Marketing scope. High-performing organic posts are often the strongest starting creatives for retargeting and lead-generation ads.",
      },
    ],
  },
  {
    slug: "video-editing",
    index: "07",
    name: "Video Editing & Short-Form Production",
    shortName: "Video Editing",
    track: "marketing-growth",
    trackLabel: "Marketing & Growth",
    category: "Video Editing",
    seoTitle: "Video Editing for Reels, YouTube & Ad Creatives | Grow Zari",
    seoDescription:
      "Commercial video editing for trekking reels, SaaS explainers, YouTube long-form, e-commerce ads, and client testimonial cuts — built for retention and conversion.",
    heroHeadline:
      "Sharp editing that holds attention and sells the next step.",
    heroLead:
      "Raw clips from a Himalayan trail, a founder recording, or a job site sit unused without structured pacing, clean sound, and narrative clarity. We edit vertical reels, YouTube videos, product walkthroughs, and testimonial stories built for real commercial use.",
    geoAnswer:
      "Grow Zari provides commercial video editing for brands across Nepal and global markets — covering Instagram Reels, TikTok, YouTube Shorts, long-form YouTube, SaaS product walkthroughs, e-commerce ad variations, and client video testimonials. Every cut is structured around hook retention, crisp audio, readable typography, and platform aspect ratios.",
    pairingTitle: "Why video editing belongs inside your growth stack",
    pairingBody:
      "Video is no longer isolated to social feeds. Embedded testimonials lift conversion on service pages, destination reels drive higher time-on-page for trekking itineraries, and tight ad hooks lower cost per acquisition on Meta and YouTube. Having video editors alongside web developers and marketers means every asset ships straight to the pages and campaigns that need it.",
    pairingHighlights: [
      {
        label: "Landing-page & testimonial embeds",
        detail:
          "Optimized MP4/WebM exports and crisp poster frames engineered to embed on your website without hurting page speed or Core Web Vitals.",
      },
      {
        label: "Retention-paced storytelling",
        detail:
          "Clean J/L-cuts, audio cleanup, restrained motion callouts, and structured first-3-second hooks without noisy gimmick templates.",
      },
      {
        label: "Multi-ratio repurposing",
        detail:
          "One 10-minute founder recording or trip reel turns into vertical 9:16 cuts, square feed posts, website hero loops, and tested paid ad hooks.",
      },
    ],
    deliverables: [
      {
        title: "Short-Form Vertical Reels (9:16)",
        detail:
          "High-retention cuts for Instagram Reels, TikTok, and YouTube Shorts with custom captions, sound design, and pacing tailored to your brand.",
      },
      {
        title: "YouTube & Educational Long-Form",
        detail:
          "Structured storytelling, chapter pacing, B-roll integration, screen-recording polish, color grading, and thumbnail direction.",
      },
      {
        title: "SaaS & Product Walkthroughs",
        detail:
          "Clear UI zoom callouts, crisp voiceover balancing, and concise feature narratives suited for homepages, demos, and onboarding.",
      },
      {
        title: "Performance Ad Variations",
        detail:
          "Multiple opening hooks, tighter CTAs, and format splits (9:16 / 4:5 / 16:9) ready for disciplined paid creative testing.",
      },
      {
        title: "Client Video Testimonials",
        detail:
          "Natural, unforced testimonial edits with lower-thirds, cleaned audio, subtitle tracks, and lightweight web-ready compression.",
      },
      {
        title: "Website-Ready Export Optimization",
        detail:
          "Fast-loading H.264/WebM encodes, matching WebP poster frames, and SRT caption files for accessibility and search context.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Creative Brief & Hook Plan",
        detail:
          "Align on target audience, destination platform, call to action, visual tone, and key proof moments inside the raw footage.",
        output: "Editing brief & structure",
      },
      {
        step: "02",
        title: "Assembly & Story Cut",
        detail:
          "Select strongest takes, tighten pauses, shape narrative pacing, and balance dialogue and ambient sound.",
        output: "First review cut",
      },
      {
        step: "03",
        title: "Color, Captions & Polish",
        detail:
          "Apply natural color correction, restrained brand-token typography, subtle motion graphics, and subtitle tracks.",
        output: "Graded review export",
      },
      {
        step: "04",
        title: "Multi-Format Delivery",
        detail:
          "Export master files, compressed web embeds, WebP posters, and SRT captions ready for your site, social, and ad accounts.",
        output: "Campaign-ready asset pack",
      },
    ],
    connectedServiceSlugs: ["social-media-marketing", "digital-marketing", "web-design"],
    targetIndustrySlugs: [
      "travel-and-trekking",
      "ecommerce",
      "saas-and-ai",
      "hvac",
      "plumbing",
    ],
    featuredCaseStudyId: "nepal-intrepid-treks",
    faqs: [
      {
        question: "How do we send raw footage?",
        answer:
          "We set up a shared Google Drive or Frame-style folder structure per project. Phone clips, camera logs, Zoom recordings, and Loom product walkthroughs are all supported.",
      },
      {
        question: "Will videos use flashy, over-animated social templates?",
        answer:
          "No. Over-edited flashing captions feel cheap and distract from authority brands. We match pacing and typography to your audience — clean and editorial for B2B/SaaS, dynamic and grounded for travel and e-commerce, direct and trustworthy for local trades.",
      },
      {
        question: "Do you optimize edited videos so they do not slow down our website?",
        answer:
          "Yes. We export web-compressed MP4/WebM versions, matching WebP poster frames, and lazy-load friendly dimensions so embedded testimonials and product clips preserve fast Core Web Vitals.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "Two structured revision rounds per deliverable are included in standard scopes, keeping turnaround predictable without dragging approvals out for weeks.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByTrack(track: ServiceTrack): ServiceItem[] {
  return SERVICES.filter((s) => s.track === track);
}
