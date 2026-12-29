import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildIndustryPageSchema,
} from "@/lib/schema";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";
import { getCaseStudyById } from "@/data/proof";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProjectBriefForm } from "@/components/project-brief-form";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return createPageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: industry.name, path: `/industries/${industry.slug}` },
  ];

  const relatedCases = industry.relatedCaseStudyIds
    .map((id) => getCaseStudyById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const otherIndustries = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildIndustryPageSchema({
          name: industry.name,
          description: industry.seoDescription,
          slug: industry.slug,
        })}
      />
      <JsonLd data={buildFaqSchema(industry.faqs)} />

      {/* HERO */}
      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2.5 border border-[#DCE7F0] bg-[#FFFFFF] px-3 py-1.5 rounded-[3px] font-mono-meta text-[11px] uppercase tracking-[0.08em]">
                <span className="text-[#145CC2]">{industry.index}</span>
                <span className="text-[#475569]">/</span>
                <span className="text-[#145CC2]">{industry.regionFocus}</span>
              </div>
              <h1 className="font-display text-[36px] sm:text-[50px] font-bold tracking-[-0.03em] leading-[1.06]">
                {industry.heroHeadline}
              </h1>
              <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[62ch]">
                {industry.heroLead}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href={`/contact?industry=${industry.slug}`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
                >
                  Plan {industry.shortName} Growth
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/industries"
                  className="inline-flex items-center rounded-[4px] border border-[#7CC4FF]/35 bg-[#09326B]/55 px-5 py-3 rounded-full text-[14.5px] font-semibold text-[#FFFFFF] hover:border-[#145CC2] transition-colors"
                >
                  All 6 industries
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 border border-[#DCE7F0] bg-[#FFFFFF] p-6 rounded-[4px] space-y-3">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                Playbook Summary
              </p>
              <p className="text-[14.5px] leading-[1.68] text-[#475569]">
                {industry.geoAnswer}
              </p>
              <p className="font-mono-meta text-[11px] text-[#5A6B82] border-t border-[#DCE7F0] pt-3">
                Primary goal:{" "}
                <span className="text-[#145CC2]">{industry.primaryGoal}</span>
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* BOTTLENECKS */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Typical Constraints
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#062654]">
              Where {industry.shortName} websites lose organic demand.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] divide-y md:divide-y-0 md:divide-x divide-[#DCE7F0] bg-[#F3F7FB]">
            {industry.bottlenecks.map((b, i) => (
              <div key={b.title} className="p-7 space-y-3">
                <span className="font-mono-meta text-[12px] text-[#475569]">
                  0{i + 1}
                </span>
                <h3 className="font-display text-[20px] font-semibold leading-snug text-[#062654]">
                  {b.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#475569]">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECOMMENDED GROWTH STACK (CROSS-SILO LINKS) */}
      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
                Recommended Stack
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#062654]">
                The IT &amp; marketing services we pair for {industry.shortName}.
              </h2>
            </div>
            <Link
              href="/growth-stack"
              className="text-[14px] font-semibold text-[#145CC2] hover:underline underline-offset-4 shrink-0"
            >
              How the 3-layer stack works →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] bg-[#FFFFFF]">
            {industry.recommendedStack.map((item, idx) => {
              const service = getServiceBySlug(item.serviceSlug);
              return (
                <div
                  key={item.serviceSlug}
                  className={`p-7 space-y-3 border-[#DCE7F0] ${
                    idx % 2 === 0 ? "md:border-r" : ""
                  } ${
                    idx < industry.recommendedStack.length - 2
                      ? "border-b"
                      : idx === industry.recommendedStack.length - 2
                        ? "border-b md:border-b-0"
                        : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.07em] text-[#475569]">
                      {item.role}
                    </span>
                    <span className="font-mono-meta text-[11px] text-[#475569]">
                      {service?.trackLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] font-semibold text-[#062654]">
                    <Link
                      href={`/services/${item.serviceSlug}`}
                      className="hover:text-[#145CC2] inline-flex items-center gap-1.5"
                    >
                      {service?.shortName ?? item.serviceSlug}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#475569]">
                    {item.rationale}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROADMAP + KPIS */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-16">
          <div className="space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                Planning Horizon
              </p>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#062654]">
                Typical six-month rollout sequence.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE7F0] bg-[#F3F7FB]">
              {industry.roadmap.map((phase) => (
                <div key={phase.window} className="p-7 space-y-4">
                  <p className="font-mono-meta text-[12px] font-medium text-[#145CC2]">
                    {phase.window}
                  </p>
                  <h3 className="font-display text-[20px] font-semibold text-[#062654]">
                    {phase.title}
                  </h3>
                  <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                    {phase.items.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span className="font-mono-meta text-[#145CC2] shrink-0">
                          ·
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-[#DCE7F0] pt-14">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                What We Track
              </p>
              <h2 className="font-display text-[26px] font-bold text-[#062654]">
                Commercial KPIs, not vanity traffic charts.
              </h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
              {industry.kpis.map((kpi) => (
                <div
                  key={kpi.metric}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                  <p className="sm:col-span-5 font-display text-[17px] font-semibold text-[#062654]">
                    {kpi.metric}
                  </p>
                  <p className="sm:col-span-7 text-[14.5px] text-[#475569]">
                    {kpi.meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      {relatedCases.length > 0 && (
        <section className="bg-[#FFFFFF] text-[#062654] border-b border-[#DCE7F0] py-20">
          <div className="gz-container space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
                  Documented Evidence
                </p>
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold mt-1">
                  Related client accounts &amp; measurement context.
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="text-[14px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
              >
                All case studies →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedCases.map((study) => (
                <article
                  key={study.id}
                  className="border border-[#DCE7F0] bg-[#FFFFFF] rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono-meta text-[11px] text-[#145CC2]">
                        {study.sector}
                      </p>
                      <h3 className="font-display text-[21px] font-semibold text-[#062654] mt-1">
                        {study.clientName}
                      </h3>
                    </div>
                    <p className="font-display text-[36px] font-bold leading-none text-[#145CC2] tabular-nums">
                      {study.primaryMetric}
                    </p>
                  </div>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    {study.workDone}
                  </p>
                  <p className="text-[12.5px] text-[#475569] border-l-2 border-[#145CC2] pl-3">
                    {study.evidenceNote}
                  </p>
                  <Link
                    href={`/case-studies#${study.id}`}
                    className="inline-block text-[13.5px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
                  >
                    Inspect full details →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ + OTHER INDUSTRIES */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                Questions
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#062654]">
                {industry.shortName} FAQ.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={industry.faqs} tone="light" />
            </div>
          </div>

          <div className="border-t border-[#DCE7F0] pt-10 flex flex-wrap items-center gap-3">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#475569] mr-2">
              Other verticals:
            </span>
            {otherIndustries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="rounded-[3px] border border-[#DCE7F0] bg-[#F3F7FB] px-3 py-1.5 text-[13px] font-medium text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2] transition-colors"
              >
                {ind.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFFFFF] text-[#062654] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
              Discuss Your Market
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.08]">
              Plan a {industry.shortName} growth stack around your real margins.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#475569]">
              Share your website, service geography, and primary revenue goal.
              We will respond with plain observations before proposing scope.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-mono-meta text-[#145CC2] hover:underline underline-offset-4"
            >
              ← Return to Grow Zari home
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ProjectBriefForm defaultIndustry={industry.slug} tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
