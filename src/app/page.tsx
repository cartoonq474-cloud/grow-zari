import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, type FaqItem } from "@/lib/schema";
import { SERVICES } from "@/data/services";
import { CLIENT_LOGOS } from "@/data/proof";
import { INSIGHTS } from "@/data/insights";
import { JsonLd } from "@/components/json-ld";
import { CredibilityStatsRow } from "@/components/credibility-stats-row";
import { ProcessStepsAccordion } from "@/components/process-steps-accordion";
import { GrowthStackDiagram } from "@/components/growth-stack-diagram";
import { FounderStrategyCard } from "@/components/founder-strategy-card";
import { IndustrySelector } from "@/components/industry-selector";
import { WorkProofVault } from "@/components/work-proof-vault";
import { ReviewsPlatformShowcase } from "@/components/reviews-platform-showcase";
import { VideoTestimonials } from "@/components/video-testimonials";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProjectBriefForm } from "@/components/project-brief-form";

export const metadata = createPageMetadata({
  title: "Grow Zari — IT Engineering, Web Development & Digital Marketing",
  description:
    "Grow Zari unites web design, web development, mobile apps, SEO, digital marketing, social media, and video editing under one team for Nepal and global markets.",
  path: "/",
});

const HOME_FAQS: FaqItem[] = [
  {
    question: "Why combine IT engineering and digital marketing inside one company?",
    answer:
      "Without a fast, crawlable, conversion-ready website or app, SEO and paid marketing stall. When web developers and marketers work for separate agencies, technical fixes sit in backlogs for months and attribution breaks. Grow Zari handles both layers from one specification sheet.",
  },
  {
    question: "Can we hire Grow Zari if we already have a website?",
    answer:
      "Yes. If your existing codebase can meet Core Web Vitals, clean URL, and structured-data requirements, we optimize it in place alongside SEO, ads, social, or video. We only recommend a rebuild when template limits or maintenance cost outweigh targeted fixes.",
  },
  {
    question: "Which markets and industries do you work with?",
    answer:
      "We operate from Kathmandu, Nepal and serve both Nepal/South Asia and international clients across the United States, the United Kingdom, Germany, Australia, and Portugal. Our primary vertical playbooks cover Travel & Trekking, E-Commerce, SaaS & AI, B2B & Manufacturing, Local HVAC, and Local Plumbing.",
  },
  {
    question: "Do you offer free audits or guaranteed Google rankings?",
    answer:
      "No. Automated audit PDFs miss real constraints, and no agency controls search-engine ranking systems or competitor moves. Audits and implementation scopes are quoted in writing after reviewing your URL, and performance is reported honestly with clear measurement limits.",
  },
  {
    question: "How does collaboration work with Bishal Oli and the Grow Zari team?",
    answer:
      "Bishal Oli stays directly involved in strategy, technical priorities, and search architecture. Businesses with their own developers and writers can choose strategy-only consultation, while teams needing execution add Grow Zari engineering, SEO, social, and video delivery.",
  },
];

export default function HomePage() {
  const [featuredInsight, ...secondaryInsights] = INSIGHTS;

  const getSpanClass = (idx: number) => {
    if (idx === 0) return "lg:col-span-6";
    if (idx === 1) return "lg:col-span-6";
    if (idx >= 2 && idx <= 4) return "lg:col-span-4";
    return "lg:col-span-6";
  };

  return (
    <>
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* 01 · HERO — FLUTED MIDNIGHT NAVY (Namina Artwork 1) */}
      <section className="namina-fluted-bg text-[#FFFFFF] pb-[72px] sm:pb-20 overflow-hidden">
        <div className="gz-container min-h-[100svh] flex flex-col justify-between pt-[104px] sm:pt-[116px] pb-7 sm:pb-9">
          <div className="my-auto py-6 sm:py-8">
            <div className="mx-auto max-w-[880px] text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/55 px-4 py-1.5 backdrop-blur-sm">
                <span className="text-[#54CE95] font-bold text-[13px]">+</span>
                <span className="text-[13px] font-medium text-[#C5D5EA]">
                  IT engineering, SEO &amp; digital marketing under one team
                </span>
              </div>

              <h1 className="font-display text-[40px] sm:text-[56px] lg:text-[66px] font-extrabold tracking-[-0.04em] leading-[1.08] text-[#FFFFFF]">
                Build the digital foundation that drives real growth.
              </h1>

              <p className="mx-auto max-w-[660px] text-[16.5px] sm:text-[18px] leading-[1.68] text-[#C5D5EA]">
                Without a fast, well-structured website, SEO and organic revenue
                stall. Grow Zari unites web design, web development, mobile apps,
                search optimization, social media, and video editing for Nepal and
                global markets.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link href="/contact" className="namina-btn-primary w-full sm:w-auto justify-between sm:justify-center">
                  <span>Discuss Your Project</span>
                  <span className="namina-btn-arrow" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link href="/services" className="namina-btn-secondary-dark w-full sm:w-auto">
                  Explore Services
                </Link>
              </div>

              <p className="text-[12.5px] text-[#9DACCD] pt-1">
                Share your website and target market — we map the technical and
                growth priorities before proposing scope.
              </p>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <a
              href="#credentials"
              className="group inline-flex items-center gap-2 rounded-full border border-[#7CC4FF]/22 bg-[#011842]/45 px-4 py-2 text-[12.5px] font-medium text-[#C5D5EA] backdrop-blur-sm transition-colors hover:border-[#54CE95]/50 hover:text-[#FFFFFF]"
            >
              <span>Scroll to see results &amp; clients</span>
              <ChevronDown
                className="h-3.5 w-3.5 text-[#54CE95] gz-scroll-nudge"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <div className="namina-light-wash flow-root relative z-10 border-b border-[#DCE7F0]">
      {/* 02 · CREDIBILITY & CLIENT LOGO MARQUEE CARD */}
      <section
        aria-label="Credentials and client logos"
        className="flow-root pb-8 sm:pb-10"
      >
        <div className="gz-container">
          <div
            id="credentials"
            className="-mt-14 sm:-mt-16 scroll-mt-28 rounded-[24px] bg-[#FFFFFF] border border-[#DCE7F0] shadow-[0_20px_50px_rgba(2,22,57,0.08)] overflow-hidden"
          >
            {/* Top Row — 4-Column Animated Credibility Stats */}
            <CredibilityStatsRow />

            {/* Bottom Row — Full-Color Infinite Client Logo Marquee */}
            <div className="gz-marquee relative overflow-hidden bg-[#FFFFFF] py-8 sm:py-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-[#FFFFFF] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-[#FFFFFF] to-transparent"
              />

              <p className="sr-only">
                Trusted by teams across Nepal and international markets
              </p>

              <div className="gz-marquee-track">
                {[0, 1].map((copyIdx) => (
                  <div
                    key={copyIdx}
                    aria-hidden={copyIdx === 1 ? true : undefined}
                    className={`gz-marquee-group flex shrink-0 items-center gap-12 sm:gap-16 pr-12 sm:pr-16 ${
                      copyIdx === 1 ? "gz-marquee-duplicate" : ""
                    }`}
                  >
                    {CLIENT_LOGOS.map((client) => {
                      const needsDarkPill = client.name === "Native Nepal";
                      return (
                        <span
                          key={`${copyIdx}-${client.name}`}
                          className={
                            needsDarkPill
                              ? "inline-flex shrink-0 items-center justify-center rounded-[10px] bg-[#021639] px-5 py-2.5"
                              : "inline-flex shrink-0 items-center justify-center"
                          }
                        >
                          <img
                            src={client.src}
                            alt={copyIdx === 0 ? client.name : ""}
                            loading="eager"
                            className="h-11 sm:h-12 w-auto max-w-[155px] object-contain"
                          />
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · SERVICES GRID — ICE-MINT WASH + FEATURED COBALT CARD (Namina Artwork 5) */}
      <section className="pt-10 pb-20 lg:pt-12 lg:pb-24">
        <div className="gz-container space-y-12">
          <div className="mx-auto max-w-[700px] text-center space-y-3">
            <h2 className="font-display text-[32px] sm:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#062654]">
              Choose one discipline or unite the whole stack.
            </h2>
            <p className="text-[16px] text-[#475569]">
              Every IT and marketing service is structured to reinforce the
              others — removing the agency handoff gap between code and demand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {SERVICES.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`${getSpanClass(idx)} group flex flex-col justify-between rounded-[22px] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 namina-cobalt-card text-[#FFFFFF] shadow-[0_20px_48px_rgba(2,22,57,0.22)] border border-[#7CC4FF]/20 hover:border-[#54CE95]/55`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.02em] leading-snug text-[#FFFFFF]">
                      {service.shortName}
                    </h3>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[12.5px] font-bold bg-[#54CE95] text-[#042433]">
                      {service.index}
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-[1.68] text-[#C5D5EA]">
                    {service.heroLead}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li
                        key={d.title}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#E2EEFC]"
                      >
                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#54CE95]" />
                        <span>{d.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-white/15 flex items-center justify-between text-[13.5px] font-semibold text-[#7CC4FF]">
                  <span>Discuss this service</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center pt-1">
            <Link href="/services" className="namina-btn-primary">
              <span>View all 7 services &amp; scope</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
      </div>

      {/* 04 · 4-STEP PROCESS & GROWTH STACK — FLUTED MIDNIGHT NAVY (Namina Artwork 4) */}
      <section className="namina-fluted-bg text-[#FFFFFF] py-20 lg:py-24">
        <div className="gz-container space-y-14">
          <div className="mx-auto max-w-[700px] text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/55 px-3.5 py-1 text-[12px] font-semibold text-[#C5D5EA]">
              <span className="text-[#54CE95]">+</span> How We Work
            </span>
            <h2 className="font-display text-[32px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.14]">
              Four steps toward steady, measurable growth.
            </h2>
            <p className="text-[16px] text-[#C5D5EA]">
              A clear sequence keeps developers, SEOs, and marketers aligned —
              so you always know what ships next and why.
            </p>
          </div>

          <ProcessStepsAccordion />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch pt-2">
            <div className="lg:col-span-6">
              <GrowthStackDiagram />
            </div>

            <div className="lg:col-span-6">
              <FounderStrategyCard />
            </div>
          </div>
        </div>
      </section>

      {/* 06 · INDUSTRY PLAYBOOKS — .namina-light-wash */}
      <section className="namina-light-wash py-20 lg:py-24 border-b border-[#DCE7F0]">
        <div className="gz-container space-y-10">
          <div className="mx-auto max-w-[700px] text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FC] border border-[#DCE7F0] px-3.5 py-1 text-[12px] font-bold text-[#145CC2]">
              + Industries
            </span>
            <h2 className="font-display text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#062654]">
              Vertical Playbooks
            </h2>
            <p className="text-[16px] text-[#475569]">
              A Himalayan trek operator, a B2B manufacturer, and an emergency
              plumber need completely different websites and SEO maps.
            </p>
          </div>

          <IndustrySelector />

          <div className="text-center">
            <Link href="/industries" className="namina-btn-secondary-light">
              View all 6 industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 07 · CASE STUDIES — DARK PROOF VAULT */}
      <WorkProofVault />

      {/* 08 · TESTIMONIALS & VIDEO — #F3F7FB */}
      <section className="bg-[#F3F7FB] py-20 lg:py-24 border-b border-[#DCE7F0]">
        <div className="gz-container">
          <div className="space-y-6">
            <div className="mx-auto max-w-[680px] text-center space-y-2.5">
              <h2 className="font-display text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#062654]">
                What Our Clients Say
              </h2>
              <p className="text-[16px] text-[#475569]">
                Verified 5.0 / 5 across 6 Google Business Profile reviews, paired
                with unedited recorded client feedback.
              </p>
            </div>

            <ReviewsPlatformShowcase mode="home" />
          </div>

          <div className="mt-14">
            <VideoTestimonials />
          </div>
        </div>
      </section>

      {/* 09 · FAQ — .namina-light-wash */}
      <section className="namina-light-wash py-20 lg:py-24 border-b border-[#DCE7F0]">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[108px] space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FC] px-3.5 py-1 text-[12px] font-bold text-[#145CC2]">
              + FAQ
            </span>
            <h2 className="font-display text-[30px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#062654]">
              Straight answers before we start.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#475569]">
              Clear expectations on how we scope IT + marketing engagements,
              work with existing sites, and measure organic growth honestly.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="namina-btn-primary">
                <span>Ask a Question</span>
                <span className="namina-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10 · INSIGHTS — Asymmetric 1 + 3 Editorial Layout in Grow Zari Brand Palette */}
      <section className="namina-fluted-bg text-[#FFFFFF] py-20 lg:py-24 border-b border-[#7CC4FF]/15">
        <div className="gz-container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2">
              <h2 className="font-display text-[32px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#FFFFFF]">
                Latest Insights
              </h2>
              <p className="text-[15.5px] text-[#C5D5EA] max-w-[540px]">
                Practical field notes on web engineering, semantic SEO, trekking
                direct bookings, and local service growth.
              </p>
            </div>

            <Link
              href="/insights"
              className="namina-btn-primary shrink-0 self-start sm:self-auto"
            >
              <span>Explore all insights</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {featuredInsight && (
              <article className="lg:col-span-7 flex">
                <Link
                  href={`/insights/${featuredInsight.slug}`}
                  className="group relative flex w-full flex-col justify-end overflow-hidden rounded-[22px] border border-[#7CC4FF]/24 bg-[#04204D] min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] shadow-[0_24px_56px_rgba(1,14,38,0.42)] transition-all duration-300 hover:border-[#54CE95]/60"
                >
                  <img
                    src={featuredInsight.coverImage}
                    alt={featuredInsight.coverAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#011536]/95 via-[#021639]/55 to-[#021639]/10"
                  />
                  <div className="relative z-10 p-6 sm:p-8 lg:p-9 space-y-3.5 max-w-[92%]">
                    <span className="inline-flex items-center rounded-full bg-[#54CE95] px-3.5 py-1 text-[12px] font-bold text-[#042433]">
                      {featuredInsight.category}
                    </span>
                    <h3 className="font-display text-[24px] sm:text-[30px] lg:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.18] text-[#FFFFFF] group-hover:text-[#E5F7EE] transition-colors">
                      {featuredInsight.title}
                    </h3>
                    <p className="text-[13px] font-medium text-[#C5D5EA]">
                      {featuredInsight.publishedAt} · {featuredInsight.readTime}
                    </p>
                  </div>
                </Link>
              </article>
            )}

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {secondaryInsights.slice(0, 3).map((article) => (
                <article key={article.slug} className="flex-1 flex">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group flex w-full items-center gap-4 sm:gap-5 rounded-[20px] border border-[#7CC4FF]/22 bg-[#062453]/72 backdrop-blur-sm p-3.5 sm:p-4 shadow-[0_12px_30px_rgba(1,14,38,0.28)] transition-all duration-200 hover:border-[#54CE95]/55 hover:bg-[#09326B]/85 hover:-translate-y-0.5"
                  >
                    <div className="relative shrink-0 w-[116px] sm:w-[152px] h-[92px] sm:h-[112px] rounded-[14px] overflow-hidden bg-[#04204D] border border-[#7CC4FF]/15">
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <span className="inline-flex items-center rounded-full bg-[#54CE95] px-3 py-0.5 text-[11px] font-bold text-[#042433]">
                        {article.category}
                      </span>
                      <h3 className="font-display text-[15.5px] sm:text-[17px] font-bold leading-[1.32] tracking-[-0.015em] text-[#FFFFFF] group-hover:text-[#54CE95] transition-colors line-clamp-3">
                        {article.title}
                      </h3>
                      <p className="text-[12px] font-medium text-[#9DACCD]">
                        {article.publishedAt} · {article.readTime}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11 · CONTACT / PROJECT BRIEF — Namina Artwork 2 Layout */}
      <section className="namina-light-wash py-20 lg:py-24">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-[34px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#062654]">
              Ready to grow? Start with a conversation.
            </h2>
            <p className="text-[16px] leading-relaxed text-[#475569]">
              Tell us briefly about your business and goals. You do not need a
              finished spec — we help map the technical and marketing steps
              together.
            </p>

            <ul className="space-y-3 pt-1">
              {[
                { num: "1", text: "Share your URL and short project brief" },
                { num: "2", text: "We review your site, market, and gaps" },
                { num: "3", text: "We reply directly with scope & next steps" },
              ].map((s) => (
                <li
                  key={s.num}
                  className="flex items-center gap-3.5 rounded-full bg-[#FFFFFF] border border-[#DCE7F0] px-3 py-2.5 shadow-[0_6px_16px_rgba(2,22,57,0.04)]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#54CE95] text-[#042433] font-display text-[13px] font-bold shrink-0">
                    {s.num}
                  </span>
                  <span className="text-[14px] font-semibold text-[#062654]">
                    {s.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-3 border-t border-[#DCE7F0] text-[14px] text-[#475569]">
              <p>
                <strong className="text-[#062654]">Email:</strong>{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#145CC2] font-semibold hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <strong className="text-[#062654]">Phone:</strong>{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-[#145CC2] font-semibold hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProjectBriefForm />
          </div>
        </div>
      </section>
    </>
  );
}
