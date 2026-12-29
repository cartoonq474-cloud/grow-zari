import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/schema";
import { INSIGHTS } from "@/data/insights";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

export const metadata = createPageMetadata({
  title: "Insights: Web Engineering, SEO & Growth Notes | Grow Zari",
  description:
    "Practical notes from Grow Zari on combining web development with technical SEO, trekking direct bookings, HVAC/plumbing local search, and honest reporting.",
  path: "/insights",
});

export default function InsightsHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildCollectionPageSchema({
          name: "Grow Zari Insights & Research Notes",
          description:
            "Field notes connecting web engineering, technical and semantic SEO, vertical playbooks, and commercial measurement.",
          path: "/insights",
          items: INSIGHTS.map((a) => ({
            name: a.title,
            path: `/insights/${a.slug}`,
            description: a.seoDescription,
          })),
        })}
      />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-5">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
            Editorial Knowledge Hub
          </p>
          <h1 className="font-display text-[38px] sm:text-[54px] font-bold tracking-[-0.03em] leading-[1.05] max-w-[18ch]">
            Notes from building and ranking real websites.
          </h1>
          <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[60ch]">
            Written without fluff or filler. Every essay addresses a specific
            engineering, search, vertical, or measurement constraint we see in
            client audits.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="gz-container space-y-12">
          <div className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
            {INSIGHTS.map((article, idx) => (
              <article
                key={article.slug}
                className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start group"
              >
                <div className="lg:col-span-3 space-y-1.5 font-mono-meta text-[12px]">
                  <p className="text-[#475569]">
                    0{idx + 1} · {article.category}
                  </p>
                  <p className="text-[#475569]">
                    {article.publishedAt} · {article.readTime}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <h2 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] leading-snug text-[#062654] group-hover:text-[#145CC2] transition-colors">
                    <Link href={`/insights/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-[15.5px] leading-relaxed text-[#475569]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right pt-1">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
                  >
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              href="/"
              className="font-mono-meta text-[13px] text-[#475569] hover:text-[#145CC2]"
            >
              ← Return to Grow Zari home
            </Link>
            <Link
              href="/contact"
              className="font-mono-meta text-[13px] font-medium text-[#145CC2] hover:underline underline-offset-4"
            >
              Suggest a topic or ask a question →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
