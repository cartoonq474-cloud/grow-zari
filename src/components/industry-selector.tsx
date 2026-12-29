"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";

export function IndustrySelector() {
  const [selectedSlug, setSelectedSlug] = useState(INDUSTRIES[0].slug);
  const current =
    INDUSTRIES.find((i) => i.slug === selectedSlug) ?? INDUSTRIES[0];

  return (
    <div className="border border-[#DCE7F0] bg-[#FFFFFF] rounded-[22px] shadow-[0_16px_42px_rgba(2,22,57,0.06)] overflow-hidden">
      <div
        role="tablist"
        aria-label="Select industry playbook"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-b border-[#DCE7F0] bg-[#F3F7FB]"
      >
        {INDUSTRIES.map((industry) => {
          const isActive = industry.slug === selectedSlug;
          return (
            <button
              key={industry.slug}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setSelectedSlug(industry.slug)}
              className={`relative px-4 py-4 text-left border-r border-b lg:border-b-0 border-[#DCE7F0] last:border-r-0 transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#052B61] text-[#FFFFFF]"
                  : "bg-transparent text-[#475569] hover:bg-[#EBF3FC] hover:text-[#062654]"
              }`}
            >
              <span
                className={`block font-display text-[11px] font-bold mb-1 ${
                  isActive ? "text-[#54CE95]" : "text-[#145CC2]"
                }`}
              >
                {industry.index}
              </span>
              <span className="block font-display text-[13.5px] font-bold leading-snug">
                {industry.shortName}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-[#54CE95]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE7F0]"
      >
        <div className="lg:col-span-6 p-7 sm:p-9 space-y-5">
          <div className="space-y-2">
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-[#145CC2]">
              {current.regionFocus}
            </p>
            <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] leading-[1.15] text-[#062654]">
              {current.name}
            </h3>
          </div>
          <p className="text-[15.5px] leading-[1.68] text-[#475569]">
            {current.heroLead}
          </p>

          <div className="border-t border-[#DCE7F0] pt-5 space-y-1.5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#5A6B82]">
              Primary Commercial Outcome
            </p>
            <p className="font-display text-[17px] font-bold text-[#0E6E4E]">
              {current.primaryGoal}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={`/industries/${current.slug}`}
              className="namina-btn-primary"
            >
              <span>Read {current.shortName} Playbook</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href={`/contact?industry=${current.slug}`}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#145CC2] hover:text-[#0B3F8C] transition-colors"
            >
              Discuss this vertical
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 p-7 sm:p-9 bg-[#F4FAF8] space-y-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-[#062654]">
              Recommended Growth Stack
            </p>
            <span className="rounded-full bg-[#E5F7EE] px-2.5 py-0.5 text-[11.5px] font-bold text-[#0E6E4E]">
              {current.recommendedStack.length} paired services
            </span>
          </div>

          <ul className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
            {current.recommendedStack.map((item) => {
              const service = getServiceBySlug(item.serviceSlug);
              return (
                <li key={item.serviceSlug} className="py-4 first:pt-3.5 last:pb-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      href={`/services/${item.serviceSlug}`}
                      className="font-display text-[16px] font-bold text-[#062654] hover:text-[#145CC2] transition-colors inline-flex items-center gap-1"
                    >
                      {service?.shortName ?? item.serviceSlug}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#145CC2]" />
                    </Link>
                    <span className="text-[11.5px] font-semibold text-[#145CC2] shrink-0">
                      {service?.trackLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                    {item.rationale}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="text-[13px] text-[#475569]">
            <span className="font-semibold text-[#062654]">Core bottleneck: </span>
            {current.bottlenecks[0]?.title}
          </div>
        </div>
      </div>
    </div>
  );
}
