"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck } from "lucide-react";

export function LimitsDisclosure({
  detail,
  tone = "light",
  defaultOpen = false,
  summaryLabel = "Verification & measurement scope",
}: {
  detail: string;
  tone?: "light" | "dark";
  defaultOpen?: boolean;
  summaryLabel?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const isDark = tone === "dark";

  return (
    <div
      className={`rounded-[12px] border transition-colors ${
        isDark
          ? "border-white/14 bg-white/[0.04] hover:border-[#7CC4FF]/35"
          : "border-[#DCE7F0] bg-[#F8FAFC] hover:border-[#CBD8E6]"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left cursor-pointer rounded-[12px] focus-visible:outline-none focus-visible:ring-2 ${
          isDark
            ? "focus-visible:ring-[#54CE95]"
            : "focus-visible:ring-[#145CC2]"
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <ShieldCheck
            className={`h-4 w-4 shrink-0 ${
              isDark ? "text-[#7CC4FF]" : "text-[#5A6B82]"
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-display text-[12.5px] font-semibold truncate ${
              isDark ? "text-[#E2EEFC]" : "text-[#062654]"
            }`}
          >
            {summaryLabel}
          </span>
          {!open && (
            <span
              className={`hidden sm:inline text-[12px] truncate ${
                isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"
              }`}
            >
              — view limits
            </span>
          )}
        </span>

        <span
          className={`inline-flex items-center gap-1 shrink-0 text-[11.5px] font-semibold ${
            isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"
          }`}
        >
          <span>{open ? "Hide" : "Read"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`px-3.5 pb-3.5 pt-1 text-[13px] leading-[1.6] border-t ${
              isDark
                ? "border-white/10 text-[#C5D5EA]"
                : "border-[#DCE7F0] text-[#475569]"
            }`}
          >
            {detail}
          </div>
        </div>
      </div>
    </div>
  );
}
