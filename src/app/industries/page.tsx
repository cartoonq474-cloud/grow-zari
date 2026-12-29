import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/schema";
import { INDUSTRIES } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

export const metadata = createPageMetadata({
  title: "Industries We Serve: Travel, E-Com, SaaS, B2B, HVAC & Plumbing",
  description:
    "Vertical IT and marketing growth stacks tailored to Travel & Trekking, E-Commerce, SaaS & AI, B2B & Manufacturing, Local HVAC, and Local Plumbing.",
  path: "/industries",
});

export default function IndustriesHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildCollectionPageSchema({
          name: "Grow Zari Industry Playbooks",
          description:
            "Six vertical-specific IT engineering and marketing playbooks across Nepal and global markets.",
          path: "/industries",
          items: INDUSTRIES.map((i) => ({
            name: i.name,
            path: `/industries/${i.slug}`,
            description: i.seoDescription,
          })),
        })}
      />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="max-w-3xl space-y-5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
              Industries Hub · Six Vertical Playbooks
            </p>
            <h1 className="font-display text-[38px] sm:text-[54px] font-bold tracking-[-0.03em] leading-[1.05]">
              Growth stacks matched to real buyer economics.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[62ch]">
              Emergency plumbers need sub-second click-to-call sites and Google
              Maps presence. Trekking operators need fast itinerary architecture
              and trail video proof. B2B manufacturers need searchable HTML spec
              catalogs. Each page below outlines the exact stack we recommend.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20 lg:py-24">
        <div className="gz-container space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] bg-[#FFFFFF]">
            {INDUSTRIES.map((industry, idx) => (
              <article
                key={industry.slug}
                className={`p-7 flex flex-col justify-between gap-7 border-[#DCE7F0] border-b ${
                  idx % 3 !== 2 ? "lg:border-r" : ""
                } ${idx % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"} ${
                  idx >= 3 ? "lg:border-b-0" : ""
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between font-mono-meta text-[11.5px]">
                    <span className="text-[#475569]">{industry.index}</span>
                    <span className="text-[#475569]">
                      {industry.recommendedStack.length} services
                    </span>
                  </div>
                  <h2 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-[#062654]">
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="hover:text-[#145CC2] transition-colors"
                    >
                      {industry.name}
                    </Link>
                  </h2>
                  <p className="font-mono-meta text-[11px] text-[#475569]">
                    {industry.regionFocus}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#475569]">
                    {industry.heroLead}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {industry.recommendedStack.map((item) => {
                      const s = getServiceBySlug(item.serviceSlug);
                      return (
                        <span
                          key={item.serviceSlug}
                          className="font-mono-meta text-[10.5px] border border-[#DCE7F0] bg-[#FFFFFF] px-2 py-0.5 rounded-[2px] text-[#475569]"
                        >
                          {s?.shortName ?? item.serviceSlug}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <Link
                  href={`/industries/${industry.slug}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
                >
                  Open {industry.shortName} playbook
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="border border-[#DCE7F0] bg-[#F3F7FB] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.05)] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-[24px] font-bold text-[#062654]">
                Operating in a neighboring vertical?
              </h2>
              <p className="text-[15px] text-[#475569]">
                We also support fintech, publishing, clinics, and education
                consultancies across Nepal and global markets. Share your URL
                and we will tell you plainly whether our stack fits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
              >
                Ask about your industry <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] bg-[#FFFFFF] px-4 py-3 text-[14px] font-medium text-[#062654]"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
