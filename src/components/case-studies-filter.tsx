"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, FileCheck2, Lock } from "lucide-react";
import { CASE_STUDIES } from "@/data/proof";
import { EvidenceLightbox } from "./evidence-lightbox";
import { LimitsDisclosure } from "./limits-disclosure";
import { EcommerceBeforeAfter } from "./ecommerce-before-after";

const SECTORS = [
  "All",
  "Travel & Trekking",
  "E-Commerce",
  "B2B SaaS & AI",
  "Publishing",
] as const;

export function CaseStudiesFilter() {
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("All");
  const filtered =
    sector === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sector === sector);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
        <div
          role="tablist"
          aria-label="Filter case studies by sector"
          className="flex flex-wrap gap-2"
        >
          {SECTORS.map((item) => {
            const count =
              item === "All"
                ? CASE_STUDIES.length
                : CASE_STUDIES.filter((c) => c.sector === item).length;
            const active = sector === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSector(item)}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#54CE95] bg-[#54CE95] text-[#042433]"
                    : "border-[#7CC4FF]/28 bg-[#09326B]/45 text-[#E2EEFC] hover:border-[#54CE95]/60 hover:text-[#FFFFFF]"
                }`}
              >
                {item} ({count})
              </button>
            );
          })}
        </div>
        <p className="text-[13px] font-medium text-[#9DACCD]">
          Showing {filtered.length} of {CASE_STUDIES.length} documented engagements
        </p>
      </div>

      <div className="space-y-10">
        {filtered.map((study) => {
          const caseNumber =
            CASE_STUDIES.findIndex((c) => c.id === study.id) + 1;

          return (
            <article
              key={study.id}
              id={study.id}
              className="rounded-[24px] border border-[#7CC4FF]/24 bg-[#041D47]/82 shadow-[0_22px_54px_rgba(1,14,38,0.36)] overflow-hidden scroll-mt-28"
            >
              {/* Header Band */}
              <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/12 bg-[#021639]/75 p-6 sm:p-8 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold">
                    <span className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.08em] text-[#54CE95]">
                      CASE 0{caseNumber}
                    </span>
                    <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold ${
                        study.named
                          ? "border border-[#54CE95]/35 bg-[#54CE95]/14 text-[#7CE5B5]"
                          : "border border-[#7CC4FF]/28 bg-[#09326B]/55 text-[#C5D5EA]"
                      }`}
                    >
                      {study.named ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#54CE95]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Lock
                          className="h-2.5 w-2.5 text-[#7CC4FF]"
                          aria-hidden="true"
                        />
                      )}
                      {study.named ? "Named Partnership" : "NDA · Anonymised"}
                    </span>
                    <span className="text-[#7CC4FF]">{study.sector}</span>
                    <span className="text-[#9DACCD] font-medium">
                      {study.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    {study.logo && (
                      <div className="inline-flex items-center rounded-[10px] bg-[#FFFFFF] px-3 py-1.5 shadow-[0_6px_18px_rgba(1,14,38,0.28)]">
                        <img
                          src={study.logo}
                          alt={`${study.clientName} logo`}
                          className="h-9 w-auto max-w-[126px] object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <h2 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#FFFFFF] leading-tight">
                        {study.clientName}
                      </h2>
                      <p className="text-[13.5px] text-[#9DACCD] mt-0.5">
                        {study.leader
                          ? `${study.leader} · ${study.location}`
                          : study.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-[15.5px] text-[#C5D5EA] leading-relaxed max-w-[68ch]">
                    {study.headline}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-white/12 lg:pl-8 space-y-2">
                  <p className="font-display text-[44px] sm:text-[52px] font-extrabold leading-none tracking-[-0.03em] text-[#54CE95] tabular-nums">
                    {study.primaryMetric}
                  </p>
                  <p className="text-[14px] font-semibold text-[#E2EEFC]">
                    {study.primaryMetricLabel}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {study.secondaryMetrics.map((m) => (
                      <li key={m} className="text-[12.5px] text-[#9DACCD]">
                        · {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Body 12-Col Grid */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-[#9DACCD] mb-2">
                        Starting Context
                      </h3>
                      <p className="text-[14.5px] leading-[1.68] text-[#C5D5EA]">
                        {study.situation}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-[#7CC4FF] mb-2">
                        Scope &amp; Work Delivered
                      </h3>
                      <p className="text-[14.5px] leading-[1.68] text-[#C5D5EA]">
                        {study.workDone}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/12 pt-5 space-y-2">
                    <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-[#54CE95]">
                      Reported Outcome
                    </h3>
                    <p className="text-[14.5px] leading-[1.68] text-[#C5D5EA]">
                      {study.outcomeNote}
                    </p>
                  </div>

                  <LimitsDisclosure
                    detail={study.measurementContext}
                    tone="dark"
                    defaultOpen={true}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap gap-2">
                      {study.servicesUsed.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#7CC4FF]/22 bg-white/[0.05] px-3 py-1 text-[12px] font-semibold text-[#E2EEFC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#54CE95] hover:text-[#FFFFFF] transition-colors"
                    >
                      Discuss a similar project
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right 6 Cols: Evidence Capture(s) OR NDA Architecture Blueprint */}
                <div className="lg:col-span-6 space-y-5">
                  {study.captures.length === 1 && study.captures[0] && (
                    <>
                      <EvidenceLightbox
                        capture={study.captures[0]}
                        surface="dark-dashboard"
                        tone="dark"
                        sourceLabel="Client Dashboard · Unedited"
                        badgeText="Live UI"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/12 rounded-[14px] border border-[#7CC4FF]/20 bg-[#021639]/75 overflow-hidden">
                        <div className="px-4 py-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#9DACCD]">
                            Channel
                          </p>
                          <p className="font-display text-[13.5px] font-bold text-[#FFFFFF] mt-0.5">
                            Organic search
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#9DACCD]">
                            Metric
                          </p>
                          <p className="font-display text-[13.5px] font-bold text-[#FFFFFF] mt-0.5">
                            Inbound enquiries
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#9DACCD]">
                            Capture
                          </p>
                          <p className="font-display text-[13.5px] font-bold text-[#54CE95] mt-0.5">
                            Unedited PNG
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {study.captures.length === 2 && (
                    <EcommerceBeforeAfter
                      beforeCapture={study.captures[0]}
                      afterCapture={study.captures[1]}
                      tone="dark"
                      defaultMode="slider"
                    />
                  )}

                  {study.captures.length === 0 && (
                    <div className="rounded-[18px] border border-[#7CC4FF]/22 bg-[#021639]/85 p-6 sm:p-7 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/30 bg-[#09326B]/55 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#7CC4FF]">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          NDA Architecture Blueprint
                        </span>
                        <span className="text-[12px] font-medium text-[#C5D5EA]">
                          {study.period}
                        </span>
                      </div>

                      <p className="text-[14px] leading-relaxed text-[#C5D5EA]">
                        Live dashboard screenshots are withheld under client
                        confidentiality. The documented execution pillars and
                        reported outcomes appear below.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {study.servicesUsed.map((pillar, i) => (
                          <div
                            key={pillar}
                            className="rounded-[12px] border border-white/12 bg-white/[0.05] p-3.5 flex items-center gap-3"
                          >
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#54CE95] text-[#042433] font-display text-[11.5px] font-extrabold">
                              0{i + 1}
                            </span>
                            <span className="font-display text-[13.5px] font-bold text-[#FFFFFF]">
                              {pillar}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-[14px] border border-[#54CE95]/28 bg-[#041D47]/70 p-4 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#9DACCD]">
                          Key Reported Outcomes
                        </p>
                        <p className="font-display text-[16px] font-bold text-[#54CE95]">
                          {study.primaryMetric} · {study.primaryMetricLabel}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {study.secondaryMetrics.map((m) => (
                            <span
                              key={m}
                              className="rounded-full border border-[#7CC4FF]/20 bg-white/[0.05] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#E2EEFC]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/12 flex items-center gap-2 text-[12.5px] text-[#9DACCD]">
                        <FileCheck2
                          className="h-4 w-4 text-[#54CE95] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{study.evidenceNote}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
