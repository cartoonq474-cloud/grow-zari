"use client";

import { useState, type FocusEvent, type KeyboardEvent } from "react";

const PROCESS_STEPS = [
  {
    num: "01",
    phase: "Audit",
    title: "Understand the bottleneck",
    detail:
      "We inspect your website, Search Console baseline, buyer journey, competitors, and tracking gaps before proposing any build or retainer.",
    deliverable:
      "Written technical, Search Console, and conversion gap brief.",
  },
  {
    num: "02",
    phase: "Blueprint",
    title: "Design the growth stack",
    detail:
      "Architecture, templates, URL hierarchies, schema markup, and channel priorities come together in one clear written roadmap.",
    deliverable:
      "Unified site architecture, URL hierarchy, schema, and channel roadmap.",
  },
  {
    num: "03",
    phase: "Delivery",
    title: "Execute across code & demand",
    detail:
      "Our engineers, SEO leads, social team, and video editors ship fixes, pages, campaigns, and creative proof in the same cycle.",
    deliverable:
      "Production code releases, search pages, campaigns, and video assets.",
  },
  {
    num: "04",
    phase: "Review",
    title: "Measure & plan next steps",
    detail:
      "Review indexed pages, impressions, clicks, verified enquiries, and available revenue sequentially — keeping seasonality and limits clear.",
    deliverable:
      "Monthly ledger of indexation, clicks, verified enquiries, and next-sprint priorities.",
  },
] as const;

export function ProcessStepsAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasActive = activeIndex !== null;

  function handleContainerBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setActiveIndex(null);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>, idx: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveIndex((prev) => (prev === idx ? null : idx));
    } else if (e.key === "Escape") {
      setActiveIndex(null);
    }
  }

  return (
    <div
      className="flex flex-col lg:flex-row gap-4 lg:gap-5 items-stretch"
      onMouseLeave={() => setActiveIndex(null)}
      onBlur={handleContainerBlur}
    >
      {PROCESS_STEPS.map((step, idx) => {
        const isActive = activeIndex === idx;

        return (
          <article
            key={step.num}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative overflow-hidden flex flex-col justify-between rounded-[22px] border backdrop-blur-sm p-6 lg:p-7 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95] lg:min-h-[330px] transition-[flex-grow,transform,background-color,border-color,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? "lg:flex-[1.72_1_0%] lg:-translate-y-1.5 border-[#54CE95]/65 bg-[#0E4494]/78 shadow-[0_24px_56px_rgba(1,16,44,0.48)] opacity-100"
                : hasActive
                  ? "lg:flex-[1_1_0%] border-[#7CC4FF]/20 bg-[#082E66]/45 opacity-80"
                  : "lg:flex-[1_1_0%] border-[#7CC4FF]/26 bg-[#0B3A7D]/42 opacity-100"
            }`}
          >
            <div className="relative z-10 space-y-5">
              {/* Top Row: Step Number Badge + Phase Pill */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#54CE95] text-[#042433] font-display text-[13px] font-bold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "scale-110" : "scale-100"
                  }`}
                >
                  {step.num}
                </span>

                <span
                  className={`rounded-full px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-[#54CE95]/18 text-[#54CE95] border border-[#54CE95]/35 opacity-100 translate-x-0"
                      : "bg-white/8 text-[#C5D5EA] border border-white/12 lg:opacity-65 lg:translate-x-1"
                  }`}
                >
                  {step.phase}
                </span>
              </div>

              {/* Title + Detail */}
              <div className="space-y-2.5">
                <h3 className="font-display text-[19px] lg:text-[20px] font-bold leading-snug text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p
                  className={`text-[14px] leading-relaxed transition-colors duration-300 ${
                    isActive ? "text-[#E2EEFC]" : "text-[#C5D5EA]"
                  }`}
                >
                  {step.detail}
                </p>
              </div>
            </div>

            {/* Expandable Deliverable Drawer */}
            <div
              className={`relative z-10 grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "grid-rows-[1fr] opacity-100 mt-5"
                  : "grid-rows-[0fr] opacity-0 mt-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-white/15 pt-4 space-y-1.5">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#54CE95]">
                    Deliverable
                  </p>
                  <p className="text-[13.5px] leading-snug font-medium text-[#FFFFFF]">
                    {step.deliverable}
                  </p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
