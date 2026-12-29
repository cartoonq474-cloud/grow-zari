import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ReviewsPlatformShowcase } from "@/components/reviews-platform-showcase";
import { VideoTestimonials } from "@/components/video-testimonials";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata = createPageMetadata({
  title: "Client Reviews & Video Testimonials | Grow Zari",
  description:
    "Verified Google Business Profile reviews and unedited video testimonials from clients working with Bishal Oli and Grow Zari across Nepal and global markets.",
  path: "/reviews",
});

const REVIEW_FAQS = [
  {
    question: "Where can I read independent reviews that Grow Zari cannot edit?",
    answer:
      "All six written reviews below are published on Google Business Profile, where a business can reply publicly but cannot edit or remove critical feedback. Use the Google Business Profile link to inspect them directly.",
  },
  {
    question: "Why is there no star-rating AggregateRating schema on this page?",
    answer:
      "Google's structured data guidelines exclude self-serving reviews — where a business marks up ratings of itself — from review rich results. Leaving AggregateRating and Review schema off this page keeps our technical SEO clean and compliant.",
  },
  {
    question: "How are client testimonials collected?",
    answer:
      "Reviews are requested after project work without incentives, discounts, or marketer-written drafts. Named testimonials and recorded videos appear only with client permission.",
  },
];

export default function ReviewsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(REVIEW_FAQS)} />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
                Independent Proof
              </p>
              <h1 className="font-display text-[38px] sm:text-[54px] font-bold tracking-[-0.03em] leading-[1.05]">
                Verified Google reviews and recorded client stories.
              </h1>
              <p className="text-[17px] leading-[1.68] text-[#C5D5EA] max-w-[60ch]">
                Client feedback tells you how collaboration works day to day.
                Pair these independent reviews with our documented{" "}
                <Link
                  href="/case-studies"
                  className="text-[#54CE95] underline underline-offset-4"
                >
                  case studies and captures
                </Link>{" "}
                to evaluate both sentiment and outcomes.
              </p>
            </div>

            <div className="lg:col-span-4 border border-[#DCE7F0] bg-[#FFFFFF] text-[#062654] p-6 rounded-[18px] shadow-[0_14px_34px_rgba(2,22,57,0.22)] space-y-3">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                Google Business Profile
              </p>
              <p className="font-display text-[44px] font-bold leading-none text-[#062654] tabular-nums">
                5.0 <span className="text-[22px] text-[#5A6B82]">/ 5</span>
              </p>
              <p className="text-[13.5px] text-[#475569]">
                Across 6 unedited Google reviews for Bishal Oli / Grow Zari.
              </p>
              <a
                href={siteConfig.socials.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#145CC2] hover:underline underline-offset-4"
              >
                Inspect on Google <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Video Stories
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#062654]">
              Recorded feedback from agency and SaaS partners.
            </h2>
          </div>
          <VideoTestimonials tone="light" />
        </div>
      </section>

      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#145CC2]">
              Google Business Profile · 6 Reviews
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#062654]">
              Published client reviews in their own words.
            </h2>
          </div>

          <ReviewsPlatformShowcase mode="page" />
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Editorial Integrity
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#062654]">
              Review standards &amp; FAQ.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={REVIEW_FAQS} tone="light" />
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] text-[#062654] py-16">
        <div className="gz-container flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="font-display text-[26px] sm:text-[30px] font-bold max-w-xl">
            Ready to discuss your website, SEO, or marketing roadmap?
          </h2>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D]"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] px-4 py-3 text-[14px] text-[#062654]"
            >
              Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
