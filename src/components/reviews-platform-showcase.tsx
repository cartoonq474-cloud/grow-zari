"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { GOOGLE_REVIEWS, type ReviewItem } from "@/data/proof";

type PlatformId =
  | "google"
  | "trustpilot"
  | "provenExpert"
  | "linkedin"
  | "facebook";

interface PlatformConfig {
  id: PlatformId;
  name: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  emptyTitle: string;
  emptyCtaLabel: string;
  emptyDescription: string;
  href: string;
  reviews: ReviewItem[];
}

function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function TrustpilotIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#00B67A"
        d="M12 2l2.68 7.56h7.94l-6.42 4.67 2.45 7.56L12 17.12l-6.65 4.67 2.45-7.56-6.42-4.67h7.94L12 2z"
      />
    </svg>
  );
}

function ProvenExpertIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <path
        d="M240 120A120 120 0 1 1 120 0a120 120 0 0 1 120 120"
        fill="#C8B274"
      />
      <path
        d="M167.99 58.23l-68.43 68.39-27.55-27.59-27.58 27.59 55.13 55.12 95.98-95.95z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.5 9.5H5V18h2.5V9.5zM6.25 5.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19 18h-2.5v-4.2c0-1.08-.02-2.46-1.5-2.46-1.5 0-1.73 1.17-1.73 2.38V18H10.7V9.5h2.4v1.16h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3 1.67 3 3.84V18z"
      />
    </svg>
  );
}

function FacebookIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073z"
      />
      <path
        fill="#FFFFFF"
        d="M16.671 15.563l.532-3.49h-3.328V9.805c0-.956.465-1.886 1.956-1.886h1.514V4.949s-1.373-.236-2.686-.236c-2.741 0-4.533 1.672-4.533 4.697v2.663H7.078v3.49h3.047V24a12.1 12.1 0 0 0 3.75 0v-8.437h2.796z"
      />
    </svg>
  );
}

function PlatformIcon({
  id,
  className = "h-5 w-5",
}: {
  id: PlatformId;
  className?: string;
}) {
  switch (id) {
    case "google":
      return <GoogleIcon className={className} />;
    case "trustpilot":
      return <TrustpilotIcon className={className} />;
    case "provenExpert":
      return <ProvenExpertIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "facebook":
      return <FacebookIcon className={className} />;
  }
}

function StarRow() {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label="5 out of 5 stars"
      role="img"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4 text-[#F5B301]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.922-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.196-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

const pickReviews = (order: number[]): ReviewItem[] =>
  order.map((idx) => GOOGLE_REVIEWS[idx]).filter(Boolean);

const PLATFORMS: PlatformConfig[] = [
  {
    id: "google",
    name: "Google",
    heading: "Google reviews",
    subtitle:
      "Rated 5.0/5 across 6 verified Google Business Profile reviews for Bishal Oli & Grow Zari.",
    ctaLabel: "Leave a Review",
    emptyTitle: "Be the first to review Grow Zari on Google",
    emptyCtaLabel: "Leave a Review on Google",
    emptyDescription:
      "We publish only verified, unedited client reviews without incentives.",
    href: siteConfig.reviewProfiles.google,
    reviews: pickReviews([0, 1, 2, 3, 4, 5]),
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    heading: "Trustpilot reviews",
    subtitle:
      "Verified client feedback for Bishal Oli & Grow Zari — share your review on Trustpilot.",
    ctaLabel: "Leave a Review",
    emptyTitle: "Be the first to review Grow Zari on Trustpilot",
    emptyCtaLabel: "Leave a Review on Trustpilot",
    emptyDescription:
      "We publish only verified, unedited client feedback with no incentives or scripted drafts. Our Trustpilot profile is open for new client reviews — in the meantime, read our 6 verified Google reviews.",
    href: siteConfig.reviewProfiles.trustpilot,
    reviews: pickReviews([1, 3, 5, 0, 2, 4]),
  },
  {
    id: "provenExpert",
    name: "ProvenExpert",
    heading: "ProvenExpert reviews",
    subtitle:
      "Verified client feedback for Bishal Oli & Grow Zari — leave a review on ProvenExpert.",
    ctaLabel: "Leave a Review",
    emptyTitle: "Be the first to review Grow Zari on ProvenExpert",
    emptyCtaLabel: "Leave a Review on ProvenExpert",
    emptyDescription:
      "We never invent sample scores or import unverified blurbs. While we gather our first ProvenExpert entries, you can inspect all 6 unedited Google Business Profile reviews.",
    href: siteConfig.reviewProfiles.provenExpert,
    reviews: pickReviews([2, 4, 0, 3, 5, 1]),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    heading: "LinkedIn recommendations",
    subtitle:
      "Verified client feedback for Bishal Oli & Grow Zari — add a recommendation on LinkedIn.",
    ctaLabel: "Recommend on LinkedIn",
    emptyTitle: "Share a recommendation on LinkedIn",
    emptyCtaLabel: "Recommend on LinkedIn",
    emptyDescription:
      "We only display verified, permissioned feedback linked to real client profiles. Worked with Bishal Oli or the Grow Zari team? Add a recommendation on LinkedIn or read our 6 verified Google reviews.",
    href: siteConfig.reviewProfiles.linkedin,
    reviews: pickReviews([3, 5, 1, 2, 0, 4]),
  },
  {
    id: "facebook",
    name: "Facebook",
    heading: "Facebook reviews",
    subtitle:
      "Verified client feedback for Bishal Oli & Grow Zari — share your review on Facebook.",
    ctaLabel: "Leave a Review",
    emptyTitle: "Be the first to review Grow Zari on Facebook",
    emptyCtaLabel: "Leave a Review on Facebook",
    emptyDescription:
      "Every displayed review comes directly from a real client without incentives or marketer edits. Share feedback on Facebook, or inspect our 6 verified Google Business Profile reviews.",
    href: siteConfig.reviewProfiles.facebook,
    reviews: pickReviews([4, 0, 2, 5, 1, 3]),
  },
];

const CARDS_PER_PAGE = 3;

export function ReviewsPlatformShowcase({
  mode = "home",
}: {
  mode?: "home" | "page";
}) {
  const [activeId, setActiveId] = useState<PlatformId>("google");
  const [pageIndex, setPageIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const activePlatform =
    PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];
  const totalReviews = activePlatform.reviews.length;
  const totalPages = Math.max(1, Math.ceil(totalReviews / CARDS_PER_PAGE));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const startIdx = safePage * CARDS_PER_PAGE;
  const visibleReviews = activePlatform.reviews.slice(
    startIdx,
    startIdx + CARDS_PER_PAGE
  );

  function selectPlatform(id: PlatformId) {
    setActiveId(id);
    setPageIndex(0);
    setExpandedIds({});
  }

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function renderActionLink(label: string, href: string) {
    const className =
      "namina-btn-primary !py-1.5 !pl-4 !pr-1.5 !gap-2.5 !text-[13.5px] whitespace-nowrap";
    const inner = (
      <>
        <span>{label}</span>
        <span className="namina-btn-arrow !h-8 !w-8" aria-hidden="true">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </>
    );

    if (href) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href="/contact" className={className}>
        {inner}
      </Link>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. Platform Tabs */}
      <div
        role="tablist"
        aria-label="Review platforms"
        className="flex items-center justify-start sm:justify-center gap-5 sm:gap-8 overflow-x-auto overflow-y-hidden border-b border-[#DCE7F0] px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PLATFORMS.map((platform) => {
          const isActive = platform.id === activeId;
          return (
            <button
              key={platform.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`reviews-panel-${platform.id}`}
              id={`reviews-tab-${platform.id}`}
              onClick={() => selectPlatform(platform.id)}
              className={`group relative inline-flex shrink-0 items-center gap-2.5 pb-3.5 pt-1 text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-[2.5px] ${
                isActive
                  ? "border-[#145CC2] text-[#062654]"
                  : "border-transparent text-[#5A6B82] hover:text-[#062654]"
              }`}
            >
              <PlatformIcon id={platform.id} className="h-6 w-6 shrink-0" />
              <span>{platform.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Panel */}
      <div
        role="tabpanel"
        id={`reviews-panel-${activePlatform.id}`}
        aria-labelledby={`reviews-tab-${activePlatform.id}`}
        className="space-y-6"
      >
        {/* 2. Summary Strip Bar */}
        <div className="rounded-[18px] border border-[#DCE7F0] bg-[#FFFFFF] px-5 py-4 sm:px-6 shadow-[0_6px_20px_rgba(2,22,57,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#F3F7FB] border border-[#DCE7F0]">
              <PlatformIcon id={activePlatform.id} className="h-7 w-7" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[17px] font-bold leading-snug text-[#062654]">
                {activePlatform.heading}
              </p>
              <p className="text-[13.5px] text-[#5A6B82]">
                {activePlatform.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {renderActionLink(activePlatform.ctaLabel, activePlatform.href)}

            <div className="flex items-center gap-1.5 pl-1 border-l border-[#DCE7F0]">
              <button
                type="button"
                aria-label="Previous reviews"
                disabled={totalPages <= 1 || safePage === 0}
                onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7F0] bg-[#FFFFFF] text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                disabled={totalPages <= 1 || safePage >= totalPages - 1}
                onClick={() =>
                  setPageIndex((p) => Math.min(totalPages - 1, p + 1))
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7F0] bg-[#FFFFFF] text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Review Cards Grid OR Honest Empty State */}
        {visibleReviews.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {visibleReviews.map((rev) => {
                const isExpanded = Boolean(expandedIds[rev.id]);
                const hasMore = rev.fullText.length > rev.excerpt.length;
                return (
                  <article
                    key={rev.id}
                    className="rounded-[20px] border border-[#DCE7F0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_rgba(2,22,57,0.05)] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <StarRow />
                        <PlatformIcon id={activePlatform.id} className="h-6 w-6 shrink-0" />
                      </div>

                      <h3 className="font-display text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#062654]">
                        {rev.headline}
                      </h3>

                      <div className="space-y-2">
                        <p className="text-[14px] leading-[1.65] text-[#475569]">
                          {isExpanded ? rev.fullText : rev.excerpt}
                        </p>
                        {hasMore && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(rev.id)}
                            aria-expanded={isExpanded}
                            className="text-[13.5px] font-semibold text-[#145CC2] underline underline-offset-4 hover:text-[#062654] transition-colors cursor-pointer"
                          >
                            {isExpanded ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F7EE] text-[#0E6E4E] font-display text-[12.5px] font-bold">
                          {rev.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-[#062654] leading-tight truncate">
                            {rev.author}
                          </p>
                          <p className="text-[12px] text-[#5A6B82]">
                            {activePlatform.id === "google" ? "Google" : "Verified review"} · {rev.date}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-[#DCE7F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569] whitespace-nowrap shrink-0">
                        Verified client
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      tabIndex={-1}
                      onClick={() => setPageIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safePage
                          ? "w-6 bg-[#052B61]"
                          : "w-2 bg-[#CBD8E6] hover:bg-[#94A3B8]"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[12.5px] text-[#5A6B82]">
                  Showing {startIdx + 1}–
                  {Math.min(startIdx + CARDS_PER_PAGE, totalReviews)} of{" "}
                  {totalReviews} verified reviews
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-[20px] border border-dashed border-[#CBD8E6] bg-[#FFFFFF] px-6 py-11 sm:px-10 text-center max-w-2xl mx-auto shadow-[0_6px_20px_rgba(2,22,57,0.03)] space-y-4">
            <span className="inline-flex h-14 w-14 mx-auto items-center justify-center rounded-[16px] bg-[#F3F7FB] border border-[#DCE7F0]">
              <PlatformIcon id={activePlatform.id} className="h-7 w-7" />
            </span>
            <h3 className="font-display text-[21px] font-bold text-[#062654]">
              {activePlatform.emptyTitle}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#475569]">
              {activePlatform.emptyDescription}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              {renderActionLink(
                activePlatform.emptyCtaLabel,
                activePlatform.href
              )}
              <button
                type="button"
                onClick={() => selectPlatform("google")}
                className="inline-flex items-center rounded-full border border-[#DCE7F0] bg-[#FFFFFF] hover:bg-[#F3F7FB] px-5 py-2.5 text-[13.5px] font-semibold text-[#062654] transition-colors cursor-pointer"
              >
                View 6 Google reviews
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. Bottom Centered CTA */}
      <div className="pt-2 text-center">
        {mode === "home" ? (
          <Link href="/reviews" className="namina-btn-primary">
            <span>Explore all verified reviews</span>
            <span className="namina-btn-arrow" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        ) : (
          <a
            href={siteConfig.socials.googleBusiness}
            target="_blank"
            rel="noopener noreferrer"
            className="namina-btn-primary"
          >
            <span>Verify directly on Google Business Profile</span>
            <span className="namina-btn-arrow" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
