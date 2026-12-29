"use client";

import { useState } from "react";
import { Maximize2, MoveHorizontal } from "lucide-react";
import type { EvidenceCapture } from "@/data/proof";
import { EvidenceLightbox, EvidenceLightboxDialog } from "./evidence-lightbox";

type ViewMode = "side-by-side" | "slider" | "toggle";

const DELTA_METRICS = [
  { label: "GSC clicks", before: "1.59K", after: "14.4K" },
  { label: "GSC impressions", before: "333K", after: "2.32M" },
  { label: "Avg. position", before: "17.6", after: "9.5" },
  { label: "Reported bounce rate", before: "Baseline", after: "-38%" },
] as const;

export function EcommerceBeforeAfter({
  beforeCapture,
  afterCapture,
  tone = "dark",
  defaultMode = "side-by-side",
}: {
  beforeCapture: EvidenceCapture;
  afterCapture: EvidenceCapture;
  tone?: "dark" | "light";
  defaultMode?: ViewMode;
}) {
  const [mode, setMode] = useState<ViewMode>(defaultMode);
  const [splitPos, setSplitPos] = useState(52);
  const [toggleSide, setToggleSide] = useState<"before" | "after">("after");
  const [inspectCapture, setInspectCapture] = useState<EvidenceCapture | null>(
    null
  );

  const isDark = tone === "dark";

  return (
    <div className="space-y-5">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rounded-[14px] border overflow-hidden flex-1 ${
            isDark
              ? "border-[#7CC4FF]/20 bg-[#011536]/65 divide-white/10"
              : "border-[#DCE7F0] bg-[#FFFFFF] divide-[#DCE7F0]"
          }`}
        >
          {DELTA_METRICS.map((item) => (
            <div key={item.label} className="px-3.5 py-2.5 space-y-0.5">
              <p
                className={`text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
                  isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"
                }`}
              >
                {item.label}
              </p>
              <p className="font-display text-[13.5px] sm:text-[14.5px] font-bold tabular-nums flex items-center gap-1.5 flex-wrap">
                <span className={isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"}>
                  {item.before}
                </span>
                <span
                  aria-hidden="true"
                  className={isDark ? "text-[#7CC4FF]" : "text-[#145CC2]"}
                >
                  →
                </span>
                <span className={isDark ? "text-[#54CE95]" : "text-[#052B61]"}>
                  {item.after}
                </span>
              </p>
            </div>
          ))}
        </div>

        <div
          role="tablist"
          aria-label="Comparison view mode"
          className={`inline-flex shrink-0 self-start xl:self-center rounded-full border p-1 ${
            isDark
              ? "border-[#7CC4FF]/25 bg-[#011536]/80"
              : "border-[#DCE7F0] bg-[#F3F7FB]"
          }`}
        >
          {(
            [
              { id: "side-by-side", label: "Side by Side" },
              { id: "slider", label: "Split Compare" },
              { id: "toggle", label: "Before / After" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? isDark
                      ? "bg-[#54CE95] text-[#042433]"
                      : "bg-[#052B61] text-[#FFFFFF]"
                    : isDark
                    ? "text-[#C5D5EA] hover:text-[#FFFFFF]"
                    : "text-[#475569] hover:text-[#062654]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <p
        className={`text-[12px] ${
          isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"
        }`}
      >
        Directional GSC captures · distinct from GA4 sessions and revenue.
        Supplied date ranges differ in length and overlap.
      </p>

      {mode === "side-by-side" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <EvidenceLightbox
            capture={beforeCapture}
            surface="light-gsc"
            tone={tone}
            sourceLabel="Search Console · Raw Capture"
            badgeText="Before"
          />
          <EvidenceLightbox
            capture={afterCapture}
            surface="light-gsc"
            tone={tone}
            sourceLabel="Search Console · Raw Capture"
            badgeText="After"
          />
        </div>
      )}

      {mode === "slider" && (
        <div className="space-y-3">
          <div
            className={`overflow-hidden rounded-[16px] border ${
              isDark
                ? "border-[#7CC4FF]/24 bg-[#041D47] shadow-[0_16px_38px_rgba(1,14,38,0.38)]"
                : "border-[#DCE7F0] bg-[#FFFFFF] shadow-[0_10px_28px_rgba(2,22,57,0.06)]"
            }`}
          >
            <div
              className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b text-[11px] font-mono-meta font-semibold uppercase tracking-[0.06em] ${
                isDark
                  ? "border-white/10 bg-[#021639]/95 text-[#C5D5EA]"
                  : "border-[#DCE7F0] bg-[#F3F7FB] text-[#475569]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-[#54CE95]"
                  aria-hidden="true"
                />
                <span>Search Console · Interactive Split Compare</span>
              </div>
              <span className="hidden sm:inline font-medium normal-case tracking-normal opacity-80">
                Drag handle to compare captures
              </span>
            </div>

            <div className="relative aspect-[2.22/1] w-full bg-[#FFFFFF] select-none overflow-hidden">
              <img
                src={beforeCapture.src}
                alt={beforeCapture.alt}
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain pointer-events-none"
              />

              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  clipPath: `inset(0 0 0 ${splitPos}%)`,
                }}
              >
                <img
                  src={afterCapture.src}
                  alt={afterCapture.alt}
                  draggable={false}
                  className="h-full w-full object-contain bg-[#FFFFFF]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#54CE95] shadow-[0_0_0_1px_rgba(2,22,57,0.22)]"
                style={{ left: `${splitPos}%`, transform: "translateX(-50%)" }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFFFFF] bg-[#021639] text-[#54CE95] shadow-[0_8px_20px_rgba(2,22,57,0.42)]">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#DCE7F0] bg-[#021639]/88 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]">
                Before · 1.59K
              </span>
              <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-[#54CE95]/45 bg-[#021639]/88 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#54CE95]">
                After · 14.4K
              </span>

              <input
                type="range"
                min={5}
                max={95}
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                aria-label="Compare before and after Search Console captures"
                className="absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <p className={isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"}>
              Split position:{" "}
              <span className="tabular-nums font-semibold">{splitPos}%</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInspectCapture(beforeCapture)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? "border-[#7CC4FF]/28 bg-white/[0.04] text-[#C5D5EA] hover:border-[#54CE95] hover:text-[#FFFFFF]"
                    : "border-[#DCE7F0] bg-[#FFFFFF] text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2]"
                }`}
              >
                <Maximize2 className="h-3 w-3" />
                Open Before raw
              </button>
              <button
                type="button"
                onClick={() => setInspectCapture(afterCapture)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? "border-[#54CE95]/40 bg-[#54CE95]/14 text-[#7CE5B5] hover:bg-[#54CE95] hover:text-[#042433]"
                    : "border-[#145CC2]/30 bg-[#EBF3FC] text-[#145CC2] hover:bg-[#052B61] hover:text-[#FFFFFF]"
                }`}
              >
                <Maximize2 className="h-3 w-3" />
                Open After raw
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === "toggle" && (
        <div className="space-y-3.5">
          <div
            className={`inline-flex rounded-full border p-1 gap-1 ${
              isDark
                ? "border-[#7CC4FF]/25 bg-[#011536]/75"
                : "border-[#DCE7F0] bg-[#F3F7FB]"
            }`}
          >
            <button
              type="button"
              onClick={() => setToggleSide("before")}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                toggleSide === "before"
                  ? isDark
                    ? "bg-[#FFFFFF] text-[#021639]"
                    : "bg-[#052B61] text-[#FFFFFF]"
                  : isDark
                  ? "text-[#C5D5EA] hover:text-[#FFFFFF]"
                  : "text-[#475569] hover:text-[#062654]"
              }`}
            >
              Before · 1.59K clicks
            </button>
            <button
              type="button"
              onClick={() => setToggleSide("after")}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                toggleSide === "after"
                  ? "bg-[#54CE95] text-[#042433]"
                  : isDark
                  ? "text-[#C5D5EA] hover:text-[#FFFFFF]"
                  : "text-[#475569] hover:text-[#062654]"
              }`}
            >
              After · 14.4K clicks
            </button>
          </div>

          {toggleSide === "before" ? (
            <EvidenceLightbox
              capture={beforeCapture}
              surface="light-gsc"
              tone={tone}
              sourceLabel="Search Console · Raw Capture"
              badgeText="Before"
            />
          ) : (
            <EvidenceLightbox
              capture={afterCapture}
              surface="light-gsc"
              tone={tone}
              sourceLabel="Search Console · Raw Capture"
              badgeText="After"
            />
          )}
        </div>
      )}

      {inspectCapture && (
        <EvidenceLightboxDialog
          capture={inspectCapture}
          open={Boolean(inspectCapture)}
          onClose={() => setInspectCapture(null)}
        />
      )}
    </div>
  );
}
