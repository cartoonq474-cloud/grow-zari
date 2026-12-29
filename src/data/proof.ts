import { assetPath } from "@/lib/site-config";

export interface EvidenceCapture {
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudyItem {
  id: string;
  sector: "Travel & Trekking" | "E-Commerce" | "B2B SaaS & AI" | "Publishing";
  named: boolean;
  clientName: string;
  leader?: string;
  location: string;
  period: string;
  headline: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  secondaryMetrics: string[];
  servicesUsed: string[];
  situation: string;
  workDone: string;
  outcomeNote: string;
  measurementContext: string;
  evidenceNote: string;
  logo?: string;
  captures: EvidenceCapture[];
}

export const CLIENT_LOGOS = [
  {
    name: "Nepal Intrepid Treks",
    src: assetPath("/assets/clients/nepal-intrepid-treks.webp"),
  },
  {
    name: "Heaven Himalaya",
    src: assetPath("/assets/clients/heaven-himalaya.webp"),
  },
  {
    name: "Namaste Hiking Trek",
    src: assetPath("/assets/clients/namaste-hiking-trek.webp"),
  },
  {
    name: "Y for Yak",
    src: assetPath("/assets/clients/y-for-yak.webp"),
  },
  {
    name: "Native Nepal",
    src: assetPath("/assets/clients/native-nepal.webp"),
  },
  {
    name: "Adventure Bound",
    src: assetPath("/assets/clients/adventure-bound.webp"),
  },
  {
    name: "Nepal Unique Treks",
    src: assetPath("/assets/clients/nepal-unique-treks.png"),
  },
  {
    name: "Igloo Himalaya Treks",
    src: assetPath("/assets/clients/igloo-himalaya-treks.webp"),
  },
  {
    name: "Khopra Ridge Trek",
    src: assetPath("/assets/clients/khopra-ridge-trek.webp"),
  },
  {
    name: "Ganesh Himal Trek",
    src: assetPath("/assets/clients/ganesh-himal-trek-mark.webp"),
  },
] as const;

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "nepal-intrepid-treks",
    sector: "Travel & Trekking",
    named: true,
    clientName: "Nepal Intrepid Treks",
    leader: "Lal Gurung · Founder & Managing Director",
    location: "Kathmandu, Nepal",
    period: "December 2025 – ongoing",
    headline:
      "Building an organic enquiry channel in Kathmandu's competitive trekking market.",
    primaryMetric: "39",
    primaryMetricLabel: "Reported monthly organic-search enquiries",
    secondaryMetrics: ["Ongoing partnership", "Organic search only (owner-confirmed)"],
    servicesUsed: ["Strategy", "Technical SEO", "Content Architecture", "Local SEO"],
    situation:
      "When the engagement started in December 2025, the website was receiving zero enquiries from organic search, as reported by Bishal Oli. Relying on referrals or third-party marketplaces leaves direct inbound demand untapped unless destination, itinerary, and local trust signals work together.",
    workDone:
      "Ongoing SEO and business-growth strategy alongside technical fixes, search-focused itinerary content, and local SEO — aligned around direct trekking enquiries rather than vanity keyword rankings.",
    outcomeNote:
      "The supplied business dashboard displays 39 customer inquiries for 'this month', confirmed by Bishal Oli as monthly organic-search enquiries (alongside an observed pattern of roughly 30+ monthly enquiries over time). Because the starting baseline was reported as zero without a dated baseline export, no percentage growth is calculated.",
    measurementContext:
      "The dashboard capture displays 'this month' without an explicit calendar month, capture timestamp, or channel-breakdown filter visible inside the image. Thirty-nine is a reported enquiry count — not confirmed trek bookings or net revenue — and does not isolate SEO from seasonal demand or referrals.",
    evidenceNote: "Original unedited dashboard screenshot preserved.",
    logo: assetPath("/assets/clients/nepal-intrepid-treks.webp"),
    captures: [
      {
        src: assetPath("/assets/case-studies/nepal-intrepid-enquiries.png"),
        alt: "Original business enquiry dashboard screenshot for Nepal Intrepid Treks showing 39 customer inquiries",
        label: "Dashboard evidence · Nepal Intrepid Treks",
        caption:
          "Original unedited bytes preserved. Monthly cadence and organic-search attribution confirmed by Bishal Oli. Enquiries represent inbound leads, not completed bookings.",
        width: 1200,
        height: 620,
      },
    ],
  },
  {
    id: "heaven-himalaya",
    sector: "Travel & Trekking",
    named: true,
    clientName: "Heaven Himalaya",
    leader: "Ramhari Adhikari · Founder & Managing Director",
    location: "Kathmandu, Nepal",
    period: "August 2026 – ongoing",
    headline:
      "Connecting international trekking demand with direct enquiries in Kathmandu.",
    primaryMetric: "56",
    primaryMetricLabel: "Reported monthly organic-search enquiries",
    secondaryMetrics: ["Ongoing partnership", "Organic search only (owner-confirmed)"],
    servicesUsed: ["Strategy", "Technical SEO", "Content Architecture", "Local SEO"],
    situation:
      "Heaven Himalaya operates in Kathmandu's international trekking and expedition space, where travellers compare routes, safety credentials, and local operators closely before reaching out. A comparable pre-engagement baseline count has not been supplied in writing, so no starting figure is inferred.",
    workDone:
      "Ongoing SEO and business-growth strategy combined with technical fixes, route and content optimization, and local visibility work so high-intent international searchers can find trips and contact the team directly.",
    outcomeNote:
      "The supplied business dashboard shows 56 customer inquiries for 'this month', confirmed by Bishal Oli as monthly organic-search enquiries. Because no comparable starting enquiry count has been supplied, no percentage increase is calculated or implied.",
    measurementContext:
      "As with the Nepal Intrepid Treks capture, the screenshot labels the window 'this month' without an explicit calendar month, capture date, or channel filter visible in the image. Enquiries measure inbound leads — not confirmed bookings — and seasonal travel demand affects volume.",
    evidenceNote: "Original unedited dashboard screenshot preserved.",
    logo: assetPath("/assets/clients/heaven-himalaya.webp"),
    captures: [
      {
        src: assetPath("/assets/case-studies/heaven-himalaya-enquiries.png"),
        alt: "Original business enquiry dashboard screenshot for Heaven Himalaya showing 56 customer inquiries",
        label: "Dashboard evidence · Heaven Himalaya",
        caption:
          "Original unedited bytes preserved. No date, average, or percentage growth claim is extrapolated beyond what the screenshot and owner confirmation establish.",
        width: 1247,
        height: 612,
      },
    ],
  },
  {
    id: "ecommerce-intent-architecture",
    sector: "E-Commerce",
    named: false,
    clientName: "Anonymised E-Commerce Store",
    location: "Confidential market",
    period: "Eight-month reported window",
    headline: "A connected category architecture from search query to purchase.",
    primaryMetric: "+312%",
    primaryMetricLabel: "Reported organic traffic growth (4.12x)",
    secondaryMetrics: ["-38% reported bounce rate", "+89% reported organic revenue"],
    servicesUsed: [
      "Category Architecture",
      "Entity Optimization",
      "Internal Linking",
      "Structured Data",
    ],
    situation:
      "The store had inconsistent rankings across commercial queries, high bounce rates on landing pages, and weak flow between informational content and transactional collections.",
    workDone:
      "Rebuilt product category architecture around search intent, connected intent clusters through internal linking, applied entity optimization, and expanded structured data rather than treating pages in isolation.",
    outcomeNote:
      "Reported outcomes over eight months include +312% organic traffic (4.12x starting baseline), -38% bounce rate, and +89% organic revenue. Directional Search Console captures are displayed below.",
    measurementContext:
      "The two Search Console captures keep their supplied Before / After order, but their displayed date windows differ in length and overlap, and exact query/page filters are not shown. GSC clicks are distinct from analytics sessions and revenue — matched-period verification baselines remain pending.",
    evidenceNote:
      "GSC captures shown as directional context; matched-period verification pending.",
    captures: [
      {
        src: assetPath("/assets/case-studies/ecommerce-gsc-before.png"),
        alt: "Google Search Console before capture showing 1.59K clicks and 333K impressions",
        label: "Before · GSC context capture",
        caption:
          "1.59K clicks · 333K impressions · 0.5% CTR · 17.6 average position. Supplied window differs in length and overlaps the After capture.",
        width: 1200,
        height: 540,
      },
      {
        src: assetPath("/assets/case-studies/ecommerce-gsc-after.png"),
        alt: "Google Search Console after capture showing 14.4K clicks and 2.32M impressions",
        label: "After · GSC context capture",
        caption:
          "14.4K clicks · 2.32M impressions · 0.6% CTR · 9.5 average position. Directional context only; distinct from GA4 sessions and revenue.",
        width: 1200,
        height: 540,
      },
    ],
  },
  {
    id: "b2b-saas-ai-discovery",
    sector: "B2B SaaS & AI",
    named: false,
    clientName: "Anonymised B2B SaaS",
    location: "Confidential market",
    period: "Campaign dates pending confirmation",
    headline: "Entity clarity and visibility beyond traditional blue links.",
    primaryMetric: "15+",
    primaryMetricLabel: "Reported AI citations",
    secondaryMetrics: ["+67% reported branded search volume"],
    servicesUsed: [
      "Entity Clarity",
      "AI Search Visibility",
      "Structured Data",
      "Knowledge Base Architecture",
    ],
    situation:
      "The company held traditional Google rankings for target software terms yet remained absent from relevant AI-generated recommendations when buyers researched options.",
    workDone:
      "Clarified pillar-page entity definitions, added source-supported references, expanded structured data, and built an accessible knowledge base structured for both search crawlers and LLM retrieval.",
    outcomeNote:
      "Reported figures include 15+ AI citations and +67% branded search volume. A separately reported 140% inbound lead-quality figure lacks a documented sample or formula, so it is intentionally excluded as a headline result.",
    measurementContext:
      "Exact campaign dates, starting counts, division of responsibilities, and source records remain pending. The 15+ citation count requires documented AI platforms, exact prompts, observation dates, and counting rules; branded search growth requires matched date ranges.",
    evidenceNote: "Anonymised context; source captures and definitions pending.",
    captures: [],
  },
  {
    id: "finance-publisher-topical-authority",
    sector: "Publishing",
    named: false,
    clientName: "Anonymised Finance Publisher",
    location: "Confidential market",
    period: "Six-month reported window",
    headline: "Reorganizing hundreds of isolated articles into a coherent topical map.",
    primaryMetric: "+180%",
    primaryMetricLabel: "Reported organic session growth",
    secondaryMetrics: ["+220% indexed pages ranking", "4.2x featured snippets"],
    servicesUsed: [
      "Topical Mapping",
      "Internal Link Restructuring",
      "Content Sequencing",
      "Gap Coverage",
    ],
    situation:
      "Hundreds of existing finance articles had been published without topical cohesion, creating overlapping coverage, weak internal equity distribution, and uneven visibility.",
    workDone:
      "Mapped the complete subject domain, identified missing subtopics, reorganized internal links so related pages reinforced clear parent hubs, and sequenced new coverage around explicit page roles.",
    outcomeNote:
      "Reported outcomes over six months include +180% organic session growth, +220% indexed pages ranking, and 4.2x featured snippets.",
    measurementContext:
      "Exact calendar dates, before/after session totals, source exports, and responsibility splits remain pending. 'Indexed pages ranking' requires an explicit ranking-threshold definition distinct from simple indexation, and featured-snippet multiples require consistent tracking criteria.",
    evidenceNote: "Anonymised context; matched baselines pending.",
    captures: [],
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  platform: "Google Business Profile";
  date: string;
  headline: string;
  focusTag: string;
  excerpt: string;
  fullText: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "new-himalaia-restaurante",
    author: "New Himalaia Restaurante",
    initials: "NH",
    platform: "Google Business Profile",
    date: "Dec 2026",
    headline: "SEO-optimized website & organic growth",
    focusTag: "Website + SEO",
    excerpt:
      "Before working with Bishal Oli, we had no website and almost no organic online visibility. Bishal helped us build a professional, SEO-optimized website and implement organic marketing strategies including SEO and AI search visibility.",
    fullText:
      "Before working with Bishal Oli, we had no website and almost no organic online visibility. Bishal helped us transform our digital presence by building a professional, SEO-optimized website and implementing effective organic marketing strategies, including SEO and AI search visibility. What impressed us most was his deep knowledge, technical expertise, and continuous support throughout the journey.",
  },
  {
    id: "namaste-hiking-trek",
    author: "Namaste Hiking Trek",
    initials: "NH",
    platform: "Google Business Profile",
    date: "Dec 2026",
    headline: "From zero to $120K through SEO & AI search",
    focusTag: "Strategy & Revenue",
    excerpt:
      "In just 8 months, Bishal helped us go from virtually zero organic revenue to generating over $120,000 in revenue through SEO alone. This wasn't just about rankings — it was about building a sustainable organic growth channel.",
    fullText:
      "Before working with Bishal Oli, our website wasn't properly SEO-optimized, we had very little organic visibility on Google, and we weren't generating meaningful business through organic search. In just 8 months, Bishal helped us go from virtually zero organic revenue to generating over $120,000 in revenue through SEO alone. What I particularly appreciate is that he understands SEO beyond keywords, backlinks, and rankings — he understands how SEO connects with customer acquisition and revenue generation.",
  },
  {
    id: "sandip-ray",
    author: "Sandip Ray",
    initials: "SR",
    platform: "Google Business Profile",
    date: "Sep 2026",
    headline: "Clear SEO & AI search strategy",
    focusTag: "Consultation",
    excerpt:
      "Bishal identified the key gaps in our SEO strategy, showed us where the opportunities were, and gave us a clear direction on what we needed to change and implement. After applying his recommendations, we saw a 6,000% increase in our results.",
    fullText:
      "I booked a consultation with Bishal Oli when our team was putting in a lot of effort but the results were not matching the work we were doing. He identified the key gaps in our SEO strategy, showed us where the opportunities were, and gave us a clear direction on what we needed to change and implement. After applying his recommendations, we saw a 6,000% increase in our results. The consultation helped us understand why our previous approach was not working and how to build a more systematic strategy.",
  },
  {
    id: "pritam-oli",
    author: "Pritam Oli",
    initials: "PO",
    platform: "Google Business Profile",
    date: "Sep 2026",
    headline: "Systematic SEO & AI search approach",
    focusTag: "Semantic SEO",
    excerpt:
      "He doesn't just focus on rankings or keywords; he looks at search intent, content structure, topical authority, technical SEO, and how a brand can become more visible across AI search platforms.",
    fullText:
      "What I really appreciate is his systematic approach to SEO. He doesn't just focus on rankings or keywords; he looks at search intent, content structure, topical authority, technical SEO, and how a brand can become more visible across AI search platforms. Bishal is knowledgeable, practical, and easy to communicate with. His approach is focused on long-term growth rather than quick tactics.",
  },
  {
    id: "jnan-leo",
    author: "Jnan Leo",
    initials: "JL",
    platform: "Google Business Profile",
    date: "Dec 2026",
    headline: "Stronger Google & AI search rankings",
    focusTag: "AI Search Visibility",
    excerpt:
      "With his expertise and strategic guidance, he helped us improve our Google rankings, increase our visibility across AI-powered platforms, and ultimately grow our organic traffic and revenue.",
    fullText:
      "Before working with Bishal, our organic visibility was not where we wanted it to be. With his expertise and strategic guidance, he helped us improve our Google rankings, increase our visibility across AI-powered platforms, and ultimately grow our organic traffic and revenue. I truly appreciate his dedication, knowledge, and continuous support.",
  },
  {
    id: "apil-thapa",
    author: "Apil Thapa",
    initials: "AT",
    platform: "Google Business Profile",
    date: "Dec 2026",
    headline: "Practical SEO & AI search guidance",
    focusTag: "AEO / GEO",
    excerpt:
      "What impressed me most was his knowledge of both traditional SEO and emerging AI search visibility (AEO/GEO). He explained everything clearly and helped us understand how customers discover our business.",
    fullText:
      "What impressed me most was his knowledge of both traditional SEO and emerging AI search visibility (AEO/GEO). He explained everything clearly and helped us understand how customers can discover our business through Google search and AI-powered search platforms. After working with him, we started seeing positive improvements in our online visibility, business growth, and revenue.",
  },
];

export interface VideoTestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  duration: string;
  initials: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  videoSrc: string;
  summary: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: "dipendra-gahatraj",
    name: "Dipendra Gahatraj",
    role: "Rankmais · Digital marketing agency",
    location: "Lisbon, Portugal",
    duration: "0:36",
    initials: "DG",
    poster: assetPath("/assets/testimonials/testimonial-from-portugal-poster.webp"),
    posterWidth: 1024,
    posterHeight: 576,
    videoSrc: assetPath("/assets/testimonials/testimonial-from-portugal.mp4"),
    summary:
      "Dipendra Gahatraj from Rankmais in Lisbon, Portugal shares his experience collaborating with Bishal Oli on SEO and client website design.",
  },
  {
    id: "sandip-roy",
    name: "Sandip Roy",
    role: "SaaS SEO Team Leader",
    location: "International SaaS",
    duration: "0:35",
    initials: "SR",
    poster: assetPath("/assets/testimonials/sandip-testimonial-poster.webp"),
    posterWidth: 576,
    posterHeight: 1024,
    videoSrc: assetPath("/assets/testimonials/sandip-testimonial.mp4"),
    summary:
      "Sandip Roy shares his video perspective on working with Bishal Oli across SEO strategy and AI search execution.",
  },
];

export const EVALUATION_STANDARDS = [
  {
    index: "01",
    label: "Causation Boundary",
    title: "Correlation vs. proof",
    detail:
      "A case study shows that a measured change followed a described intervention over a defined window. It cannot prove SEO or a single change caused every movement, because seasonality, algorithm updates, competitor moves, and parallel ads also affect results.",
  },
  {
    index: "02",
    label: "Data Hygiene",
    title: "Keep every metric distinct",
    detail:
      "Clicks and impressions are kept separate from analytics sessions. Inbound enquiries are never presented as confirmed bookings or net revenue. Zero-baseline percentage gains are never fabricated.",
  },
  {
    index: "03",
    label: "Selection Transparency",
    title: "Disclose scope and limits",
    detail:
      "Every portfolio is a selected sample. Clients needing confidentiality remain anonymised; engagements under two months are omitted until a fair comparison window exists; unshipped recommendations are not claimed as wins.",
  },
  {
    index: "04",
    label: "Direct Checking",
    title: "Verify before you hire",
    detail:
      "Ask any agency for client-owned data with named dates and a plain list of what else changed during the period. Where a named client consents to speak, we are glad to ask about a direct reference.",
  },
] as const;

export function getCaseStudyById(id: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.id === id);
}
