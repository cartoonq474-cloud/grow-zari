import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getIndustryBySlug } from "@/data/industries";
import { getCaseStudyById } from "@/data/proof";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProjectBriefForm } from "@/components/project-brief-form";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortName, path: `/services/${service.slug}` },
  ];

  const pairedServices = service.connectedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const targetIndustries = service.targetIndustrySlugs
    .map((i) => getIndustryBySlug(i))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const featuredCase = getCaseStudyById(service.featuredCaseStudyId);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildServiceSchema({
          name: service.name,
          description: service.seoDescription,
          slug: service.slug,
          category: service.category,
        })}
      />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      {/* HERO */}
      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2.5 border border-[#DCE7F0] bg-[#FFFFFF] px-3 py-1.5 rounded-[3px] font-mono-meta text-[11px] uppercase tracking-[0.08em]">
                <span className="text-[#145CC2]">{service.index}</span>
                <span className="text-[#475569]">/</span>
                <span className="text-[#145CC2]">{service.trackLabel}</span>
              </div>
              <h1 className="font-display text-[38px] sm:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] max-w-[20ch]">
                {service.heroHeadline}
              </h1>
              <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[62ch]">
                {service.heroLead}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
                >
                  Scope {service.shortName}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#7CC4FF]/35 bg-[#09326B]/55 px-5 py-3 rounded-full text-[14.5px] font-semibold text-[#FFFFFF] hover:border-[#145CC2] transition-colors"
                >
                  All 7 services
                </Link>
              </div>
            </div>

            {/* Direct GEO answer capsule in top 20% */}
            <aside className="lg:col-span-4 border border-[#DCE7F0] bg-[#FFFFFF] p-6 rounded-[4px] space-y-3">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                Service Summary
              </p>
              <p className="text-[14.5px] leading-[1.68] text-[#475569]">
                {service.geoAnswer}
              </p>
              <p className="font-mono-meta text-[11px] text-[#5A6B82] border-t border-[#DCE7F0] pt-3">
                Part of the{" "}
                <Link
                  href="/"
                  className="text-[#145CC2] hover:underline underline-offset-4"
                >
                  Grow Zari Growth Stack
                </Link>
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* TOP-20% BIDIRECTIONAL IT <-> MARKETING CONNECTION */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                Stack Dependency
              </p>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#062654]">
                {service.pairingTitle}
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#475569]">
                {service.pairingBody}
              </p>
              <div className="pt-2 space-y-2">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                  Paired services inside Grow Zari:
                </p>
                <div className="flex flex-wrap gap-2">
                  {pairedServices.map((pair) => (
                    <Link
                      key={pair.slug}
                      href={`/services/${pair.slug}`}
                      className="inline-flex items-center gap-1 rounded-[3px] border border-[#DCE7F0] bg-[#F3F7FB] px-3 py-1.5 text-[13.5px] font-semibold text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2] transition-colors"
                    >
                      {pair.shortName}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#DCE7F0] bg-[#F3F7FB] rounded-[4px] divide-y divide-[#DCE7F0]">
              {service.pairingHighlights.map((h, i) => (
                <div key={h.label} className="p-6 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-meta text-[11.5px] text-[#145CC2]">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-[18px] font-semibold text-[#062654]">
                      {h.label}
                    </h3>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#475569] pl-7">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Scope &amp; Deliverables
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#062654]">
              What gets engineered and shipped.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] bg-[#FFFFFF]">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className={`p-6 sm:p-7 space-y-2.5 border-[#DCE7F0] border-b ${
                  idx % 3 !== 2 ? "lg:border-r" : ""
                } ${idx % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"} ${
                  idx >= 3 ? "lg:border-b-0" : ""
                }`}
              >
                <span className="font-mono-meta text-[11.5px] text-[#145CC2]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-[18px] font-semibold text-[#062654] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Execution Sequence
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#062654]">
              How we deliver {service.shortName}.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] divide-y md:divide-y-0 md:divide-x divide-[#DCE7F0] bg-[#F3F7FB]">
            {service.processSteps.map((s) => (
              <div key={s.step} className="p-6 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <span className="font-mono-meta text-[12px] text-[#145CC2]">
                    Step {s.step}
                  </span>
                  <h3 className="font-display text-[19px] font-semibold text-[#062654]">
                    {s.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#475569]">
                    {s.detail}
                  </p>
                </div>
                <p className="font-mono-meta text-[11.5px] text-[#475569] border-t border-[#DCE7F0] pt-3">
                  {s.output}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES & PROOF BRIDGE */}
      <section className="bg-[#FFFFFF] text-[#062654] border-b border-[#DCE7F0] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
              Relevant Verticals
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.025em]">
              Industries where {service.shortName} drives the clearest return.
            </h2>
            <ul className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
              {targetIndustries.map((ind) => (
                <li
                  key={ind.slug}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="font-display text-[18px] font-semibold text-[#062654] hover:text-[#145CC2] inline-flex items-center gap-1"
                    >
                      {ind.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <p className="text-[13px] text-[#475569] mt-0.5">
                      {ind.primaryGoal}
                    </p>
                  </div>
                  <span className="font-mono-meta text-[11px] text-[#5A6B82] shrink-0">
                    {ind.index}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {featuredCase && (
            <div className="lg:col-span-6 border border-[#DCE7F0] bg-[#FFFFFF] rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-7 space-y-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                Related Documented Engagement · {featuredCase.sector}
              </p>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[22px] font-semibold text-[#062654]">
                    {featuredCase.clientName}
                  </h3>
                  <p className="text-[13px] text-[#475569] mt-0.5">
                    {featuredCase.period}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-[38px] font-bold leading-none text-[#145CC2] tabular-nums">
                    {featuredCase.primaryMetric}
                  </p>
                </div>
              </div>
              <p className="text-[14.5px] leading-relaxed text-[#475569]">
                {featuredCase.workDone}
              </p>
              <p className="text-[12.5px] leading-relaxed text-[#475569] border-l-2 border-[#145CC2] pl-3">
                {featuredCase.evidenceNote}
              </p>
              <Link
                href={`/case-studies#${featuredCase.id}`}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
              >
                Inspect full evidence &amp; limits →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Questions
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#062654]">
              {service.shortName} FAQ.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={service.faqs} tone="light" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFFFFF] text-[#062654] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
              Scope This Service
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.08]">
              Request a written scope for {service.shortName}.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#475569]">
              Share your website URL, market, and current bottleneck. We will
              confirm whether standalone {service.shortName} is enough or which
              paired layer should ship alongside it.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-mono-meta text-[#145CC2] hover:underline underline-offset-4"
            >
              ← Return to Grow Zari home
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ProjectBriefForm defaultService={service.slug} tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
