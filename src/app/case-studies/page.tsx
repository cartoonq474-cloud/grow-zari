import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { CASE_STUDIES, EVALUATION_STANDARDS } from "@/data/proof";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { CaseStudiesFilter } from "@/components/case-studies-filter";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata = createPageMetadata({
  title: "Documented Case Studies & Evidence Standards | Grow Zari",
  description:
    "Five documented client engagements across trekking, e-commerce, B2B SaaS, and publishing — shown with original dashboard captures and clear measurement limits.",
  path: "/case-studies",
});

const CASE_FAQS = [
  {
    question: "Why are some engagements named and others anonymised?",
    answer:
      "Clients are named only when attribution is appropriate and aligned with the partnership. Many SaaS, e-commerce, and publishing teams keep their search strategies and metrics confidential, so those engagements appear anonymised by sector.",
  },
  {
    question: "Do reported enquiry counts equal confirmed bookings or sales?",
    answer:
      "No. For Nepal Intrepid Treks (39) and Heaven Himalaya (56), figures represent reported monthly organic-search enquiries displayed on each business dashboard — not confirmed trek departures or net revenue.",
  },
  {
    question: "Why do you state overlapping date windows and missing baselines?",
    answer:
      "Search results move with seasonality, algorithm updates, competitor shifts, and parallel ads. Disclosing unequal screenshot ranges, pending exports, and missing filters prevents overstating what a single capture can prove.",
  },
  {
    question: "Can prospective clients request a direct reference?",
    answer:
      "Yes, subject to client availability. Send your URL and sector through our contact page and we can ask whether an existing client in a comparable market is open to speaking directly.",
  },
];

export default function CaseStudiesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildCollectionPageSchema({
          name: "Grow Zari Documented Case Studies",
          description:
            "Five documented SEO and growth engagements presented with source captures, attribution boundaries, and measurement context.",
          path: "/case-studies",
          items: CASE_STUDIES.map((c) => ({
            name: `${c.clientName} — ${c.primaryMetric} ${c.primaryMetricLabel}`,
            path: `/case-studies#${c.id}`,
            description: c.headline,
          })),
        })}
      />
      <JsonLd data={buildFaqSchema(CASE_FAQS)} />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-8">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/55 px-3.5 py-1 text-[12px] font-semibold text-[#C5D5EA] backdrop-blur-sm">
              <span className="text-[#54CE95] font-bold">+</span> Evidence &amp; Methodology
            </span>
            <h1 className="font-display text-[38px] sm:text-[54px] font-bold tracking-[-0.03em] leading-[1.05]">
              The work, the captures, and the limits of what each number proves.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[62ch]">
              Five documented engagements across Travel &amp; Trekking,
              E-Commerce, B2B SaaS, and Publishing — presented transparently
              without invented zero-baseline percentages or conflated metrics.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/15 pt-8">
            <div>
              <p className="font-display text-[32px] font-bold text-[#FFFFFF] tabular-nums">
                5
              </p>
              <p className="text-[13px] text-[#C5D5EA]">
                Documented engagements
              </p>
            </div>
            <div>
              <p className="font-display text-[32px] font-bold text-[#FFFFFF] tabular-nums">
                2
              </p>
              <p className="text-[13px] text-[#C5D5EA]">
                Named Kathmandu clients
              </p>
            </div>
            <div>
              <p className="font-display text-[32px] font-bold text-[#FFFFFF] tabular-nums">
                4
              </p>
              <p className="text-[13px] text-[#C5D5EA]">
                Unedited dashboard/GSC captures
              </p>
            </div>
            <div>
              <p className="font-display text-[32px] font-bold text-[#54CE95] tabular-nums">
                100%
              </p>
              <p className="text-[13px] text-[#C5D5EA]">
                Measurement limits disclosed
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#021639] text-[#FFFFFF] border-y border-[#7CC4FF]/18 py-16 lg:py-20">
        <div className="gz-container">
          <CaseStudiesFilter />
        </div>
      </section>

      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Evaluation Standards
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#062654]">
              How to read an SEO case study critically.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#DCE7F0] rounded-[22px] overflow-hidden shadow-[0_12px_34px_rgba(2,22,57,0.05)] bg-[#FFFFFF]">
            {EVALUATION_STANDARDS.map((std, idx) => (
              <div
                key={std.index}
                className={`p-7 space-y-2.5 border-[#DCE7F0] ${
                  idx % 2 === 0 ? "md:border-r" : ""
                } ${idx < 2 ? "border-b" : idx === 2 ? "border-b md:border-b-0" : ""}`}
              >
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                  {std.index} · {std.label}
                </p>
                <h3 className="font-display text-[20px] font-semibold text-[#062654]">
                  {std.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#475569]">
                  {std.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Verification FAQ
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#062654]">
              Questions about these numbers.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={CASE_FAQS} tone="light" />
          </div>
        </div>
      </section>

      <section className="namina-light-wash text-[#062654] py-16 lg:py-20">
        <div className="gz-container flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[28px] font-bold tracking-[-0.02em]">
              Want to inspect how this applies to your site?
            </h2>
            <p className="text-[15px] text-[#475569]">
              Share your URL and target market for an honest diagnostic scope.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/contact" className="namina-btn-primary">
              <span>Discuss your project</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/" className="namina-btn-secondary-light">
              Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
