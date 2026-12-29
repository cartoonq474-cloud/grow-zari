import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { GrowthStackDiagram } from "@/components/growth-stack-diagram";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata = createPageMetadata({
  title: "The Growth Stack: IT Engineering + Marketing | Grow Zari",
  description:
    "How Grow Zari connects web engineering, mobile apps, semantic SEO, paid demand, social media, and video editing into one compounding revenue system.",
  path: "/growth-stack",
});

const PRINCIPLES = [
  {
    num: "01",
    title: "Be accessible",
    detail:
      "Turn site plans and topical maps into crawlable architecture with fast Core Web Vitals, clean canonicals, and server-rendered HTML.",
    tags: ["Crawlability", "Indexing", "Speed"],
  },
  {
    num: "02",
    title: "Be understood",
    detail:
      "Clarify entities, service attributes, schema relationships, and internal link hierarchy so both Google and AI platforms interpret what you sell accurately.",
    tags: ["Entities", "JSON-LD", "Hierarchy"],
  },
  {
    num: "03",
    title: "Be relevant",
    detail:
      "Map buyer intent across commercial pages, comparison queries, and supporting articles — linking answers directly to the right offer.",
    tags: ["Intent", "Topical Maps", "Internal Links"],
  },
  {
    num: "04",
    title: "Be credible",
    detail:
      "Pair factual documentation with real client proof, edited field video, active social channels, and independent third-party references.",
    tags: ["Evidence", "Video Proof", "Digital PR"],
  },
  {
    num: "05",
    title: "Be valuable",
    detail:
      "Measure indexed coverage, impressions, clicks, qualified enquiries, and available revenue sequentially so budgets follow evidence.",
    tags: ["Enquiries", "Bookings", "Attribution"],
  },
] as const;

const STACK_FAQS = [
  {
    question: "Do we have to buy all seven services to use the Growth Stack?",
    answer:
      "No. Most engagements start with the exact two or three services removing your biggest bottleneck — for example, Web Development + SEO for a trekking company, or Web Design + Local SEO + Ads for an HVAC contractor.",
  },
  {
    question: "How does this differ from a traditional full-service agency?",
    answer:
      "Traditional agencies often subcontract web development and treat SEO as a separate monthly blog package. In Grow Zari, architecture, code, search strategy, and conversion creative follow a single technical brief from day one.",
  },
  {
    question: "Where should a business with no website start?",
    answer:
      "Start with Layer 01 (Web Design and SEO-First Web Development) paired with foundational technical/local SEO mapping before launching so URL structure, schema, and enquiry paths are correct on day one.",
  },
];

export default function GrowthStackPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Growth Stack", path: "/growth-stack" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(STACK_FAQS)} />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-24">
        <div className="gz-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
                Core Methodology
              </p>
              <h1 className="font-display text-[38px] sm:text-[52px] font-bold tracking-[-0.03em] leading-[1.05]">
                Without the right site, SEO cannot compound. Without search, the site stays invisible.
              </h1>
              <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[60ch]">
                The Grow Zari Growth Stack joins software and web engineering
                with search visibility, holistic digital marketing, social
                distribution, and video editing — eliminating the handoff delays
                that stall most marketing budgets.
              </p>
              <div className="border-l-2 border-[#145CC2] bg-[#FFFFFF] p-5 rounded-r-[3px] max-w-[62ch]">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2] mb-1.5">
                  Direct Summary
                </p>
                <p className="text-[14.5px] leading-relaxed text-[#475569]">
                  A Growth Stack aligns three interdependent layers: fast,
                  crawlable IT infrastructure (web design, web development,
                  mobile apps); demand capture (technical, semantic, local SEO
                  and paid marketing); and conversion proof (social media and
                  edited video). Fixing all three under one team shortens time
                  from launch to qualified enquiries.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
                >
                  Scope Your Growth Stack
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DCE7F0] px-5 py-3 text-[14.5px] font-semibold text-[#062654] hover:border-[#145CC2] transition-colors"
                >
                  Back to overview
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <GrowthStackDiagram />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20 lg:py-24">
        <div className="gz-container space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Search Visibility Engineering
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.08] text-[#062654]">
              Five operating principles behind every build and campaign.
            </h2>
          </div>

          <div className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
            {PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 items-start"
              >
                <span className="lg:col-span-1 font-mono-meta text-[13px] font-medium text-[#145CC2]">
                  {p.num} / 05
                </span>
                <h3 className="lg:col-span-3 font-display text-[22px] font-semibold text-[#062654]">
                  {p.title}
                </h3>
                <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#475569]">
                  {p.detail}
                </p>
                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-meta text-[11px] border border-[#DCE7F0] bg-[#F3F7FB] px-2.5 py-1 rounded-[2px] text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20 lg:py-24">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#062654]">
              All 7 Stack Services
            </h2>
            <ul className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
              {SERVICES.map((s) => (
                <li key={s.slug} className="py-3.5 flex items-center justify-between gap-4">
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-display text-[16.5px] font-semibold text-[#062654] hover:text-[#145CC2] inline-flex items-center gap-1"
                  >
                    {s.shortName}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="font-mono-meta text-[11px] text-[#475569]">
                    {s.trackLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#062654]">
              6 Industry Playbooks
            </h2>
            <ul className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
              {INDUSTRIES.map((i) => (
                <li key={i.slug} className="py-3.5 flex items-center justify-between gap-4">
                  <Link
                    href={`/industries/${i.slug}`}
                    className="font-display text-[16.5px] font-semibold text-[#062654] hover:text-[#145CC2] inline-flex items-center gap-1"
                  >
                    {i.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="font-mono-meta text-[11px] text-[#475569]">
                    {i.recommendedStack.length} paired services
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Questions
            </p>
            <h2 className="font-display text-[30px] font-bold tracking-[-0.03em] text-[#062654]">
              How the unified model works.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={STACK_FAQS} tone="light" />
          </div>
        </div>
      </section>
    </>
  );
}
