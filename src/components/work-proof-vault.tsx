"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Lock,
} from "lucide-react";
import { CASE_STUDIES } from "@/data/proof";
import { EvidenceLightbox } from "./evidence-lightbox";
import { LimitsDisclosure } from "./limits-disclosure";
import { EcommerceBeforeAfter } from "./ecommerce-before-after";

const PROOF_STANDARDS = [
  "Unedited source captures",
  "Enquiries kept distinct from bookings",
  "Zero fabricated baselines",
] as const;

export function WorkProofVault() {
  const namedCases = CASE_STUDIES.filter((c) => c.named);
  const ecommerceCase = CASE_STUDIES.find(
    (c) => c.id === "ecommerce-intent-architecture"
  );
  const ndaCases = CASE_STUDIES.filter(
    (c) => !c.named && c.id !== "ecommerce-intent-architecture"
  );

  return (
    <section className="namina-fluted-bg text-[#FFFFFF] py-20 lg:py-24 border-y border-[#7CC4FF]/15">
      <div className="gz-container space-y-12">
        <div className="mx-auto max-w-[780px] text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/55 px-3.5 py-1 text-[12px] font-semibold text-[#C5D5EA] backdrop-blur-sm">
            <span className="text-[#54CE95] font-bold">+</span> Work &amp; Proof
          </span>

          <h2 className="font-display text-[32px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#FFFFFF]">
            Documented Case Studies
          </h2>

          <p className="text-[16px] leading-[1.65] text-[#C5D5EA] max-w-[62ch] mx-auto">
            Original client captures presented with clear attribution, delivered
            scope, and explicit measurement limits. Enquiries are kept distinct
            from bookings and revenue.
          </p>

          <ul className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-[#7CC4FF]/24 bg-[#011536]/60 px-5 py-2.5 text-[12.5px] font-semibold text-[#E2EEFC] backdrop-blur-sm">
            {PROOF_STANDARDS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#54CE95] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Row 1: Named Kathmandu Dark Glass Dossier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {namedCases.map((study, idx) => (
            <article
              key={study.id}
              className="group rounded-[22px] border border-[#7CC4FF]/24 bg-[#041D47]/82 backdrop-blur-md hover:border-[#54CE95]/55 transition-colors p-6 sm:p-7 flex flex-col gap-5 shadow-[0_20px_50px_rgba(1,14,38,0.34)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/12">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.08em] text-[#54CE95]">
                    CASE 0{idx + 1}
                  </span>
                  <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                  <span className="rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/65 px-2.5 py-0.5 text-[11px] font-semibold text-[#E2EEFC]">
                    {study.sector}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#54CE95]/35 bg-[#54CE95]/14 px-2.5 py-0.5 text-[11px] font-bold text-[#7CE5B5]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#54CE95]"
                    aria-hidden="true"
                  />
                  Named · Owner-confirmed
                </span>
              </div>

              <div className="flex items-start justify-between gap-5">
                <div className="space-y-3 min-w-0">
                  {study.logo && (
                    <div className="inline-flex items-center rounded-[10px] bg-[#FFFFFF] px-3 py-1.5 shadow-[0_6px_18px_rgba(1,14,38,0.28)]">
                      <img
                        src={study.logo}
                        alt={`${study.clientName} logo`}
                        className="h-8 w-auto max-w-[128px] object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-[23px] font-bold tracking-[-0.02em] text-[#FFFFFF] leading-tight">
                      {study.clientName}
                    </h3>
                    <p className="text-[13px] text-[#C5D5EA] mt-1">
                      {study.leader}
                    </p>
                    <p className="text-[12px] text-[#9DACCD]">
                      {study.location}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 rounded-[14px] border border-[#54CE95]/28 bg-[#021639]/75 px-4 py-3">
                  <p className="font-display text-[40px] sm:text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[#54CE95] tabular-nums">
                    {study.primaryMetric}
                  </p>
                  <p className="text-[11px] font-semibold text-[#C5D5EA] mt-1.5 max-w-[126px] leading-snug">
                    monthly organic enquiries
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[14.5px] leading-[1.6] text-[#C5D5EA]">
                  {study.headline}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {study.servicesUsed.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-[#7CC4FF]/22 bg-white/[0.05] px-2.5 py-1 text-[11.5px] font-semibold text-[#E2EEFC]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {study.captures[0] && (
                <EvidenceLightbox
                  capture={study.captures[0]}
                  surface="dark-dashboard"
                  tone="dark"
                  sourceLabel="Client Dashboard · Unedited"
                  badgeText="Live UI"
                />
              )}

              <LimitsDisclosure detail={study.measurementContext} tone="dark" />

              <div className="mt-auto pt-3 border-t border-white/12 flex items-center justify-between gap-4">
                <span className="text-[12.5px] text-[#9DACCD]">
                  {study.period}
                </span>
                <Link
                  href={`/case-studies#${study.id}`}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#54CE95] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>Read case breakdown</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: Full-width E-Commerce Vault Spotlight */}
        {ecommerceCase && ecommerceCase.captures.length === 2 && (
          <article className="rounded-[24px] border border-[#54CE95]/30 bg-[#021639]/88 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(1,14,38,0.42)] space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/12 pb-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.08em] text-[#54CE95]">
                    CASE 03
                  </span>
                  <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/28 bg-[#09326B]/55 px-3 py-0.5 text-[11px] font-semibold text-[#C5D5EA]">
                    <Lock className="h-3 w-3 text-[#7CC4FF]" aria-hidden="true" />
                    Anonymised · E-Commerce
                  </span>
                  <span className="text-[12px] text-[#9DACCD]">
                    {ecommerceCase.period}
                  </span>
                </div>

                <h3 className="font-display text-[25px] sm:text-[31px] font-extrabold tracking-[-0.025em] leading-[1.16] text-[#FFFFFF]">
                  {ecommerceCase.headline}
                </h3>

                <p className="text-[14.5px] leading-[1.65] text-[#C5D5EA] max-w-[60ch]">
                  {ecommerceCase.workDone}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ecommerceCase.servicesUsed.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#7CC4FF]/22 bg-white/[0.05] px-2.5 py-1 text-[11.5px] font-semibold text-[#E2EEFC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-white/12 pt-5 lg:pt-0 lg:pl-7">
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none text-[#54CE95] tabular-nums">
                    +312%
                  </p>
                  <p className="text-[11.5px] text-[#C5D5EA] mt-1.5">
                    organic traffic
                  </p>
                </div>
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none text-[#FFFFFF] tabular-nums">
                    +89%
                  </p>
                  <p className="text-[11.5px] text-[#C5D5EA] mt-1.5">
                    organic revenue
                  </p>
                </div>
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none text-[#7CC4FF] tabular-nums">
                    -38%
                  </p>
                  <p className="text-[11.5px] text-[#C5D5EA] mt-1.5">
                    bounce rate
                  </p>
                </div>
              </div>
            </div>

            <EcommerceBeforeAfter
              beforeCapture={ecommerceCase.captures[0]}
              afterCapture={ecommerceCase.captures[1]}
              tone="dark"
              defaultMode="slider"
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
              <div className="flex-1">
                <LimitsDisclosure
                  detail={ecommerceCase.measurementContext}
                  tone="dark"
                />
              </div>
              <Link
                href={`/case-studies#${ecommerceCase.id}`}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#54CE95] hover:text-[#FFFFFF] transition-colors shrink-0 self-start md:self-center"
              >
                <span>Read full breakdown</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        )}

        {/* Row 3: 2-Column NDA Engagements Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ndaCases.map((study, idx) => (
            <article
              key={study.id}
              className="group rounded-[20px] border border-[#7CC4FF]/20 bg-[#062453]/72 backdrop-blur-sm hover:border-[#54CE95]/55 transition-colors p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.08em] text-[#54CE95]">
                      CASE 0{idx + 4}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#7CC4FF]/25 bg-[#021639]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#C5D5EA]">
                      <Lock
                        className="h-2.5 w-2.5 text-[#7CC4FF]"
                        aria-hidden="true"
                      />
                      NDA · Anonymised
                    </span>
                    <span className="text-[12px] text-[#9DACCD]">
                      {study.sector}
                    </span>
                  </div>
                  <h3 className="font-display text-[20px] font-bold text-[#FFFFFF]">
                    {study.clientName}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-display text-[32px] font-extrabold leading-none text-[#54CE95] tabular-nums">
                    {study.primaryMetric}
                  </p>
                  <p className="text-[11px] text-[#C5D5EA] mt-1">
                    {study.primaryMetricLabel}
                  </p>
                </div>
              </div>

              <p className="text-[14px] leading-relaxed text-[#C5D5EA]">
                {study.headline}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {study.secondaryMetrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-[#54CE95]/30 bg-[#54CE95]/12 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#7CE5B5]"
                  >
                    {m}
                  </span>
                ))}
                {study.servicesUsed.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#7CC4FF]/20 bg-white/[0.04] px-2.5 py-0.5 text-[11.5px] font-medium text-[#E2EEFC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-3 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#9DACCD]">
                  <FileCheck2
                    className="h-3.5 w-3.5 text-[#54CE95]"
                    aria-hidden="true"
                  />
                  {study.evidenceNote}
                </span>
                <Link
                  href={`/case-studies#${study.id}`}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#7CC4FF] hover:text-[#54CE95]"
                >
                  Breakdown
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link href="/case-studies" className="namina-btn-primary">
            <span>Inspect all 5 case studies</span>
            <span className="namina-btn-arrow" aria-hidden="true">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link href="/contact" className="namina-btn-secondary-dark">
            Request a diagnostic
          </Link>
        </div>
      </div>
    </section>
  );
}
