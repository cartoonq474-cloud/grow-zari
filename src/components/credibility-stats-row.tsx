"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, Building2, CalendarCheck2, Globe } from "lucide-react";

const LABEL_MS_PER_CHAR = 52;
const LABEL_TO_CAPTION_PAUSE_MS = 90;
const CAPTION_MS_PER_CHAR = 34;

const STATS = [
  {
    from: 0,
    to: 4,
    suffix: "+",
    duration: 1800,
    delay: 150,
    label: "Years of experience",
    caption: "SEO, web & digital marketing",
    icon: CalendarCheck2,
  },
  {
    from: 0,
    to: 100,
    suffix: "+",
    duration: 2400,
    delay: 470,
    label: "Projects completed",
    caption: "Across IT & SEO engagements",
    icon: Briefcase,
  },
  {
    from: 0,
    to: 6,
    suffix: "",
    duration: 1900,
    delay: 790,
    label: "Markets served",
    caption: "Nepal · US · UK · Germany · Australia · Portugal",
    icon: Globe,
  },
  {
    from: 2018,
    to: 2026,
    suffix: "",
    duration: 2000,
    delay: 1110,
    label: "Grow Zari established",
    caption: "Strategy & execution",
    icon: Building2,
  },
] as const;

type StatFrame = {
  value: number;
  labelLen: number;
  captionLen: number;
  activeField: "none" | "label" | "caption";
};

const FINAL_FRAMES: StatFrame[] = STATS.map((s) => ({
  value: s.to,
  labelLen: s.label.length,
  captionLen: s.caption.length,
  activeField: "none",
}));

const INITIAL_ANIM_FRAMES: StatFrame[] = STATS.map((s) => ({
  value: s.from,
  labelLen: 0,
  captionLen: 0,
  activeField: "none",
}));

export function CredibilityStatsRow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [frames, setFrames] = useState<StatFrame[]>(FINAL_FRAMES);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || startedRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    let rafId = 0;

    function startAnimation() {
      if (startedRef.current) return;
      startedRef.current = true;
      setHasAnimated(true);

      const startTime = performance.now();
      const maxEnd = Math.max(
        ...STATS.map((s) => {
          const numEnd = s.delay + s.duration;
          const labelStart = s.delay + 180;
          const labelEnd = labelStart + s.label.length * LABEL_MS_PER_CHAR;
          const captionStart = labelEnd + LABEL_TO_CAPTION_PAUSE_MS;
          const captionEnd =
            captionStart + s.caption.length * CAPTION_MS_PER_CHAR;
          return Math.max(numEnd, captionEnd);
        })
      );

      setFrames(INITIAL_ANIM_FRAMES);

      function tick(now: number) {
        const elapsed = now - startTime;

        const nextFrames: StatFrame[] = STATS.map((stat) => {
          // Number count-up
          const numElapsed = elapsed - stat.delay;
          let value: number = stat.from;
          if (numElapsed > 0) {
            const p = Math.min(1, numElapsed / stat.duration);
            const eased = 1 - Math.pow(1 - p, 2.6);
            value = Math.round(stat.from + (stat.to - stat.from) * eased);
          }

          // Label typewriter
          const labelStart = stat.delay + 180;
          const labelDuration = stat.label.length * LABEL_MS_PER_CHAR;
          const labelEnd = labelStart + labelDuration;

          // Caption typewriter
          const captionStart = labelEnd + LABEL_TO_CAPTION_PAUSE_MS;
          const captionDuration = stat.caption.length * CAPTION_MS_PER_CHAR;
          const captionEnd = captionStart + captionDuration;

          let labelLen = 0;
          let captionLen = 0;
          let activeField: StatFrame["activeField"] = "none";

          if (elapsed >= labelStart) {
            const lp = Math.min(1, (elapsed - labelStart) / labelDuration);
            labelLen = Math.min(
              stat.label.length,
              Math.floor(lp * stat.label.length)
            );
            if (elapsed < labelEnd) {
              activeField = "label";
            } else {
              labelLen = stat.label.length;
            }
          }

          if (elapsed >= captionStart) {
            const cp = Math.min(1, (elapsed - captionStart) / captionDuration);
            captionLen = Math.min(
              stat.caption.length,
              Math.floor(cp * stat.caption.length)
            );
            if (elapsed < captionEnd) {
              activeField = "caption";
            } else {
              captionLen = stat.caption.length;
              activeField = "none";
            }
          } else if (elapsed >= labelEnd && elapsed < captionStart) {
            activeField = "label";
          }

          return { value, labelLen, captionLen, activeField };
        });

        setFrames(nextFrames);

        if (elapsed < maxEnd) {
          rafId = requestAnimationFrame(tick);
        } else {
          setFrames(FINAL_FRAMES);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#DCE7F0]"
    >
      {STATS.map((stat, idx) => {
        const Icon = stat.icon;
        const frame = frames[idx];
        const borderClass = [
          idx < 3 ? "border-b" : "",
          idx < 2 ? "sm:border-b" : "sm:border-b-0",
          idx % 2 === 0 ? "sm:border-r" : "",
          "lg:border-b-0",
          idx < 3 ? "lg:border-r" : "lg:border-r-0",
          "border-[#DCE7F0]",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <div
            key={stat.label}
            className={`group flex items-start gap-4 px-6 py-6 sm:px-7 sm:py-7 transition-colors duration-200 hover:bg-[#F8FCFA] ${borderClass}`}
          >
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E5F7EE] text-[#0E6E4E] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#D6F3E5] ${
                hasAnimated ? "gz-stat-pop" : ""
              }`}
              style={
                hasAnimated ? { animationDelay: `${stat.delay}ms` } : undefined
              }
              aria-hidden="true"
            >
              <Icon className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="font-display text-[34px] sm:text-[36px] font-extrabold leading-none tracking-[-0.03em] text-[#062654] tabular-nums">
                <span className="sr-only">
                  {`${stat.to}${stat.suffix}`}
                </span>
                <span className="relative inline-block" aria-hidden="true">
                  <span className="invisible">
                    {`${stat.to}${stat.suffix}`}
                  </span>
                  <span className="absolute inset-0">
                    {`${frame.value}${stat.suffix}`}
                  </span>
                </span>
              </p>
              <p className="font-display text-[15px] font-bold leading-snug text-[#062654]">
                <span className="sr-only">{stat.label}</span>
                <span className="relative block" aria-hidden="true">
                  <span className="invisible">{stat.label}</span>
                  <span className="absolute inset-0">
                    {stat.label.slice(0, frame.labelLen)}
                    {frame.activeField === "label" && (
                      <span className="gz-type-caret" />
                    )}
                  </span>
                </span>
              </p>
              <p className="text-[13px] leading-[1.45] text-[#5A6B82]">
                <span className="sr-only">{stat.caption}</span>
                <span className="relative block" aria-hidden="true">
                  <span className="invisible">{stat.caption}</span>
                  <span className="absolute inset-0">
                    {stat.caption.slice(0, frame.captionLen)}
                    {frame.activeField === "caption" && (
                      <span className="gz-type-caret" />
                    )}
                  </span>
                </span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
