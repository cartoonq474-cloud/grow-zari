import Link from "next/link";
import { ExternalLink, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ProjectBriefForm } from "@/components/project-brief-form";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata = createPageMetadata({
  title: "Contact Grow Zari — Start a Web, App or SEO Project",
  description:
    "Send your website URL, target markets, and project goals to Grow Zari in Kathmandu, Nepal. Working across Nepal, US, UK, Germany, Australia, and Portugal.",
  path: "/contact",
});

const ENGAGEMENT_MODES = [
  {
    index: "01",
    title: "Technical & SEO Audit Quote",
    detail:
      "Manual review of crawl coverage, site speed, semantic gaps, and conversion bottlenecks. Scope and fee agreed upfront — not an automated PDF.",
  },
  {
    index: "02",
    title: "Strategy Consultation Only",
    detail:
      "Direct strategic guidance and roadmap priorities while your internal developers and writers execute (NPR 40,000/month in Nepal; custom international scopes).",
  },
  {
    index: "03",
    title: "Full Growth Stack Delivery",
    detail:
      "Combined web design, development, mobile apps, SEO, paid demand, social media, and video editing shipped by Grow Zari under one written scope.",
  },
  {
    index: "04",
    title: "White-Label Agency Support",
    detail:
      "Specialist semantic SEO, technical audits, and web builds delivered behind the scenes for agencies in Europe, North America, and Australia.",
  },
] as const;

const CONTACT_FAQS = [
  {
    question: "Should I share passwords or Search Console access in the form?",
    answer:
      "No. Never send website passwords, Search Console credentials, or private customer data in an initial message. Any read-only access required for an agreed audit is arranged securely after scope is signed.",
  },
  {
    question: "Does submitting this form confirm a booked meeting?",
    answer:
      "No. Sending your brief starts a review of your website and goals. Any meeting time is agreed directly by email or WhatsApp reply.",
  },
  {
    question: "Do you offer a free audit?",
    answer:
      "No. Real manual audits take focused engineering and SEO analysis, so scope and fees are discussed after reviewing your URL and requirements.",
  },
  {
    question: "Do you work across international time zones?",
    answer:
      "Yes. Grow Zari operates from Kathmandu, Nepal and serves businesses across Nepal, the United States, the United Kingdom, Germany, Australia, and Portugal.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; industry?: string }>;
}) {
  const params = await searchParams;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(CONTACT_FAQS)} />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-4">
                <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
                  Project Intake · Kathmandu &amp; Global
                </p>
                <h1 className="font-display text-[38px] sm:text-[50px] font-bold tracking-[-0.03em] leading-[1.06]">
                  Tell us what you are building or fixing.
                </h1>
                <p className="text-[16.5px] leading-[1.68] text-[#C5D5EA]">
                  Share your website URL, target markets, and whether your team
                  needs strategy guidance or full Grow Zari execution across
                  code, search, social, and video.
                </p>
              </div>

              <div className="border-t border-white/15 pt-6 space-y-4 text-[14.5px]">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-[#FFFFFF] hover:text-[#145CC2] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#145CC2] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-[#FFFFFF] hover:text-[#145CC2] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#145CC2] shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FFFFFF] hover:text-[#145CC2] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#145CC2] shrink-0" />
                  <span>WhatsApp direct chat</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#5A6B82]" />
                </a>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#C5D5EA] hover:text-[#145CC2] transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[#145CC2] shrink-0" />
                  <span>Kathmandu, Nepal · Google Maps Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#5A6B82]" />
                </a>
              </div>

              <div className="border-t border-white/15 pt-6 space-y-2 text-[13.5px] text-[#C5D5EA]">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                  What helps us reply cleanly
                </p>
                <ul className="space-y-1.5">
                  <li>· Website URL and primary products or services</li>
                  <li>· Target markets (Nepal and/or international)</li>
                  <li>· Recent redesign, migration, or visibility drop</li>
                  <li>· Whether your team can implement or needs delivery</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProjectBriefForm
                defaultService={params.service}
                defaultIndustry={params.industry}
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Starting Points
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#062654]">
              Four ways engagements begin.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#DCE7F0] rounded-[12px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] divide-y md:divide-y-0 md:divide-x divide-[#DCE7F0] bg-[#F3F7FB]">
            {ENGAGEMENT_MODES.map((m) => (
              <div key={m.index} className="p-6 space-y-3">
                <span className="font-mono-meta text-[12px] text-[#145CC2]">
                  {m.index}
                </span>
                <h3 className="font-display text-[19px] font-semibold text-[#062654]">
                  {m.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#475569]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F7FB] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Before You Write
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#062654]">
              Contact FAQ.
            </h2>
            <Link
              href="/"
              className="inline-block text-[13.5px] font-mono-meta text-[#145CC2] hover:underline underline-offset-4 pt-2"
            >
              ← Return home
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={CONTACT_FAQS} tone="light" />
          </div>
        </div>
      </section>
    </>
  );
}
