"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type LayerItem = {
  id: "foundation" | "demand" | "amplification";
  num: string;
  shortLabel: string;
  label: string;
  summary: string;
  items: readonly { label: string; href: string }[];
  dependsNote: string;
};

const LAYERS: readonly LayerItem[] = [
  {
    id: "foundation",
    num: "01",
    shortLabel: "Foundation",
    label: "IT Foundation",
    summary:
      "Search visibility fails on slow, fragile websites. We engineer server-rendered HTML, clean URL hierarchies, fast mobile tap targets, and connected mobile apps first.",
    items: [
      { label: "Web Design", href: "/services/web-design" },
      { label: "Web Development", href: "/services/web-development" },
      {
        label: "Mobile App Development",
        href: "/services/mobile-app-development",
      },
    ],
    dependsNote: "Unlocks Layer 02 indexing & paid Quality Score",
  },
  {
    id: "demand",
    num: "02",
    shortLabel: "Demand",
    label: "Organic & Demand Engine",
    summary:
      "Once the codebase is sound, we map entities, topical clusters, Google Business Profile signals, and targeted paid search so qualified buyers discover your commercial pages.",
    items: [
      { label: "Search Engine Optimization", href: "/services/seo" },
      {
        label: "Holistic Digital Marketing",
        href: "/services/digital-marketing",
      },
    ],
    dependsNote: "Compounds enquiries on top of Layer 01",
  },
  {
    id: "amplification",
    num: "03",
    shortLabel: "Proof",
    label: "Attention & Proof",
    summary:
      "Buyers verify credibility before submitting an enquiry. Real field clips, product walkthroughs, and editorial social feeds reinforce trust across your pages and retargeting funnels.",
    items: [
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing",
      },
      { label: "Video Editing", href: "/services/video-editing" },
    ],
    dependsNote: "Feeds proof back into Layer 01",
  },
] as const;

export function GrowthStackDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = LAYERS.length;
  const active = LAYERS[activeIdx] ?? LAYERS[0];
  const nextIdx = (activeIdx + 1) % total;
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextLayer = LAYERS[nextIdx];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta > 0) {
      setActiveIdx(nextIdx);
    } else {
      setActiveIdx(prevIdx);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx(nextIdx);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx(prevIdx);
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className="flex flex-col justify-between rounded-[22px] border border-[#7CC4FF]/28 bg-[#041D47]/80 backdrop-blur-xl text-[#FFFFFF] shadow-[0_20px_50px_rgba(2,22,57,0.32)] overflow-hidden min-h-[540px] h-full"
    >
      {/* Minimal top bar */}
      <div className="px-6 sm:px-7 pt-6 pb-4 flex items-center justify-between gap-4">
        <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#9DACCD]">
          Grow Zari · 3-Layer Stack
        </span>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Stack layers"
          >
            {LAYERS.map((layer, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Layer ${layer.num}: ${layer.shortLabel}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95] ${
                    isSelected
                      ? "w-8 bg-[#54CE95]"
                      : "w-3 bg-white/20 hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[12px] font-semibold text-[#C5D5EA] tabular-nums">
            {active.num} / 03
          </span>
        </div>
      </div>

      {/* Smooth horizontal slide viewport */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 overflow-hidden flex items-center"
      >
        <div
          className="flex w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeIdx * 100}%)` }}
        >
          {LAYERS.map((layer, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={layer.id}
                aria-hidden={!isActive}
                className="w-full shrink-0 px-6 sm:px-8 py-4 relative flex flex-col justify-center gap-5"
              >
                {/* Oversized watermark numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute right-7 top-0 font-display text-[96px] font-extrabold leading-none text-white/[0.04] tabular-nums"
                >
                  {layer.num}
                </span>

                <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-[#54CE95]/35 bg-[#54CE95]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#7CE5B5]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#54CE95]"
                    aria-hidden="true"
                  />
                  {layer.shortLabel}
                </span>

                <h3 className="relative font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.025em] text-[#FFFFFF] leading-[1.12]">
                  {layer.label}
                </h3>

                <p className="relative text-[15px] leading-[1.7] text-[#C5D5EA] max-w-[46ch]">
                  {layer.summary}
                </p>

                <div className="relative flex flex-wrap gap-2.5 pt-1">
                  {layer.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/28 bg-[#021639]/70 px-4 py-2 text-[13px] font-semibold text-[#EBF3FC] hover:border-[#54CE95] hover:bg-[#54CE95] hover:text-[#042433] transition-colors"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean bottom navigation bar */}
      <div className="px-6 sm:px-8 pb-6 pt-3 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[12.5px] text-[#9DACCD]">{active.dependsNote}</p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label={`Previous layer: ${LAYERS[prevIdx].shortLabel}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-[#FFFFFF] hover:border-[#54CE95] hover:text-[#54CE95] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label={`Next layer: ${nextLayer.shortLabel}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#54CE95]/45 bg-[#54CE95]/16 px-4 py-2 text-[13px] font-bold text-[#7CE5B5] hover:bg-[#54CE95] hover:text-[#042433] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54CE95]"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
