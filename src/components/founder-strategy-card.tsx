"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function FounderStrategyCard() {
  const [open, setOpen] = useState(false);

  return (
    <article
      data-open={open ? "true" : "false"}
      className="group relative overflow-hidden rounded-[22px] border border-[#7CC4FF]/28 bg-[#021639] min-h-[540px] h-full shadow-[0_20px_50px_rgba(2,22,57,0.32)] transition-[border-color] duration-500 hover:border-[#54CE95]/55 data-[open=true]:border-[#54CE95]/55"
    >
      {/* Full-bleed portrait */}
      <img
        src={siteConfig.founder.portrait}
        alt="Bishal Oli, Founder and CEO of Grow Zari"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] group-data-[open=true]:scale-[1.04]"
      />

      {/* Base resting gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#011536] via-[#021639]/55 via-42% to-transparent"
      />

      {/* Hover / open frosted scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#011536]/86 backdrop-blur-[8px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 group-data-[open=true]:opacity-100"
      />

      {/* Subtle resting affordance pill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#011536]/65 px-3 py-1 text-[11px] font-semibold tracking-[0.02em] text-[#DCE9F8] backdrop-blur-md opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0 group-data-[open=true]:opacity-0"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#54CE95]" />
        <span className="lg:hidden">Tap for bio</span>
        <span className="hidden lg:inline">Hover for bio</span>
      </div>

      {/* Bottom-pinned content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full border border-[#54CE95]/40 bg-[#54CE95]/18 px-3 py-1 text-[11.5px] font-bold text-[#7CE5B5] backdrop-blur-sm">
              Founder-Led Strategy
            </span>
            <h3 className="font-display text-[26px] sm:text-[28px] font-bold text-[#FFFFFF] leading-tight">
              {siteConfig.founder.name}
            </h3>
            <p className="text-[13px] font-medium text-[#C5D5EA]">
              Founder &amp; CEO · Kathmandu
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={
              open
                ? "Hide founder bio and comparison"
                : "Show founder bio and comparison"
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#011536]/60 text-[#FFFFFF] backdrop-blur-md transition-all duration-300 hover:border-[#54CE95] hover:bg-[#54CE95] hover:text-[#042433] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95]"
          >
            <Plus className="h-4.5 w-4.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 group-focus-within:rotate-45 group-data-[open=true]:rotate-45" />
          </button>
        </div>

        {/* Collapsible body (always in DOM for SEO & keyboard navigation) */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] group-data-[open=true]:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="opacity-0 translate-y-3 transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 group-data-[open=true]:opacity-100 group-data-[open=true]:translate-y-0">
              <p className="pt-4 text-[14px] leading-relaxed text-[#DCE9F8]">
                Founder &amp; CEO of Grow Zari and Semantic SEO strategist in
                Kathmandu. Active across digital marketing, SEO, and AI search
                since 2022 — leading strategy directly alongside our engineering
                and media team.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-[13.5px]">
                <Link
                  href="/about"
                  className="font-bold text-[#54CE95] hover:text-[#7CE5B5] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95] rounded-sm"
                >
                  Founder background →
                </Link>
                <a
                  href={siteConfig.founder.consultancyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#9DACCD] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FF] rounded-sm"
                >
                  seoexpertkathmandu.com
                </a>
              </div>

              <div className="border-t border-white/12 pt-4 mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px] sm:text-[13px]">
                  <div className="rounded-[12px] bg-white/[0.06] border border-white/10 p-3.5">
                    <p className="font-display font-bold text-[#9DACCD] mb-1">
                      Siloed Agencies
                    </p>
                    <p className="text-[#C5D5EA] leading-snug">
                      Slow handoffs, stuck SEO audit PDFs, conflicting reports.
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#54CE95]/14 border border-[#54CE95]/35 p-3.5">
                    <p className="font-display font-bold text-[#7CE5B5] mb-1">
                      Grow Zari Stack
                    </p>
                    <p className="text-[#EBF7F2] font-medium leading-snug">
                      SEO inside code, fast sprints, one honest revenue ledger.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
