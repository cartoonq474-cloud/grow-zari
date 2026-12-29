import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/schema";
import { SERVICES, getServicesByTrack } from "@/data/services";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

export const metadata = createPageMetadata({
  title: "IT & Digital Marketing Services | Grow Zari",
  description:
    "Explore Grow Zari's seven connected services: web design, web development, mobile app development, SEO, digital marketing, social media, and video editing.",
  path: "/services",
});

export default function ServicesHubPage() {
  const itServices = getServicesByTrack("it-engineering");
  const marketingServices = getServicesByTrack("marketing-growth");
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildCollectionPageSchema({
          name: "Grow Zari IT & Marketing Services",
          description:
            "Seven integrated IT engineering and digital marketing services designed to operate as one revenue growth stack.",
          path: "/services",
          items: SERVICES.map((s) => ({
            name: s.name,
            path: `/services/${s.slug}`,
            description: s.seoDescription,
          })),
        })}
      />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="max-w-3xl space-y-5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
              Services Hub · Two Connected Tracks
            </p>
            <h1 className="font-display text-[38px] sm:text-[54px] font-bold tracking-[-0.03em] leading-[1.05]">
              Engineering and marketing scoped as one system.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[62ch]">
              Hire a single specialist track or combine IT infrastructure with
              ongoing SEO, paid search, social media, and video production.
              Every engagement starts with written deliverables and clear
              ownership.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20 lg:py-24">
        <div className="gz-container space-y-16">
          {/* Track 01 */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE7F0] pb-5">
              <div>
                <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                  Track 01 · Layer 01 Foundation
                </p>
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#062654] mt-1">
                  IT &amp; Digital Engineering
                </h2>
              </div>
              <p className="text-[14.5px] text-[#475569] max-w-md">
                The technical foundation required before SEO, ads, and video can
                compound reliably.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {itServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col justify-between rounded-[22px] p-7 transition-all duration-200 hover:-translate-y-1 namina-cobalt-card text-[#FFFFFF] shadow-[0_20px_48px_rgba(2,22,57,0.22)] border border-[#7CC4FF]/20 hover:border-[#54CE95]/55"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                        {s.shortName}
                      </h3>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[12.5px] font-bold bg-[#54CE95] text-[#042433]">
                        {s.index}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-[#C5D5EA]">
                      {s.heroLead}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {s.deliverables.slice(0, 3).map((d) => (
                        <li
                          key={d.title}
                          className="flex items-start gap-2.5 text-[13px] text-[#E2EEFC]"
                        >
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#54CE95]" />
                          <span>{d.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 pt-4 border-t border-white/15 flex items-center justify-between text-[13.5px] font-semibold text-[#7CC4FF]">
                    <span>Explore {s.shortName}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Track 02 */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE7F0] pb-5">
              <div>
                <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
                  Track 02 · Layers 02 &amp; 03 Growth
                </p>
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#062654] mt-1">
                  Search, Marketing &amp; Media Production
                </h2>
              </div>
              <p className="text-[14.5px] text-[#475569] max-w-md">
                Organic search, multi-channel demand capture, social authority,
                and edited video proof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {marketingServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col justify-between rounded-[22px] p-7 transition-all duration-200 hover:-translate-y-1 namina-cobalt-card text-[#FFFFFF] shadow-[0_20px_48px_rgba(2,22,57,0.22)] border border-[#7CC4FF]/20 hover:border-[#54CE95]/55"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[23px] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                        {s.shortName}
                      </h3>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[12.5px] font-bold bg-[#54CE95] text-[#042433]">
                        {s.index}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-[#C5D5EA]">
                      {s.heroLead}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {s.deliverables.slice(0, 3).map((d) => (
                        <li
                          key={d.title}
                          className="flex items-start gap-2.5 text-[13px] text-[#E2EEFC]"
                        >
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#54CE95]" />
                          <span>{d.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 pt-4 border-t border-white/15 flex items-center justify-between text-[13.5px] font-semibold text-[#7CC4FF]">
                    <span>Explore {s.shortName}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="border border-[#DCE7F0] bg-[#FFFFFF] text-[#062654] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.05)] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-[26px] font-bold tracking-[-0.02em]">
                Not sure which combination removes your bottleneck first?
              </h2>
              <p className="text-[15px] text-[#475569]">
                Send your website URL and target market. We will map the exact
                technical and marketing priorities before proposing a scope.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
              >
                Discuss your project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] px-4 py-3 text-[14px] font-medium text-[#062654] hover:border-[#145CC2] transition-colors"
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
