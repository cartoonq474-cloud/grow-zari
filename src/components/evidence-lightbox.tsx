"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, X } from "lucide-react";
import type { EvidenceCapture } from "@/data/proof";

export function EvidenceLightboxDialog({
  capture,
  open,
  onClose,
}: {
  capture: EvidenceCapture;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(94vw,1120px)] rounded-[18px] border border-[#DCE7F0] bg-[#FFFFFF] p-0 text-[#062654] shadow-2xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#09326B] px-5 py-3.5 bg-[#021639] text-[#FFFFFF]">
        <div className="min-w-0">
          <p className="font-display text-[13.5px] font-bold text-[#54CE95] truncate">
            {capture.label}
          </p>
          <p className="text-[12px] text-[#C5D5EA]">
            Original unedited capture · {capture.width} × {capture.height}px
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={capture.src}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/30 bg-[#09326B]/50 px-3 py-1.5 text-[12px] font-semibold text-[#7CC4FF] hover:bg-[#09326B] hover:text-[#FFFFFF] transition-colors"
          >
            Open raw file
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#7CC4FF]/30 bg-[#09326B]/60 text-[#FFFFFF] hover:border-[#54CE95] hover:bg-[#54CE95] hover:text-[#042433] transition-colors cursor-pointer"
            aria-label="Close screenshot viewer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="bg-[#0B0F17] p-3 sm:p-5 max-h-[74vh] overflow-auto">
        {open && (
          <img
            src={capture.src}
            alt={capture.alt}
            className="mx-auto max-h-[66vh] w-auto object-contain rounded-[8px]"
          />
        )}
      </div>

      <div className="border-t border-[#DCE7F0] bg-[#FFFFFF] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#475569]">
        <p className="leading-relaxed">{capture.caption}</p>
        <span className="text-[11.5px] font-medium text-[#5A6B82] shrink-0">
          Press Esc to close
        </span>
      </div>
    </dialog>
  );
}

export function EvidenceLightbox({
  capture,
  tone = "light",
  surface,
  sourceLabel,
  badgeText,
  showCaption = true,
}: {
  capture: EvidenceCapture;
  tone?: "light" | "dark";
  surface?: "dark-dashboard" | "light-gsc";
  sourceLabel?: string;
  badgeText?: string;
  showCaption?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const resolvedSurface =
    surface ??
    (capture.height > 0 && capture.width / capture.height >= 2.1
      ? "light-gsc"
      : "dark-dashboard");
  const isDarkChrome = tone === "dark";
  const isDarkSurface = resolvedSurface === "dark-dashboard";
  const resolvedLabel = sourceLabel ?? capture.label;

  return (
    <figure className="space-y-2.5">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect ${capture.label}`}
        className={`group relative block w-full overflow-hidden rounded-[16px] border text-left cursor-pointer transition-all duration-200 ${
          isDarkChrome
            ? "border-[#7CC4FF]/22 bg-[#041D47] shadow-[0_14px_34px_rgba(1,14,38,0.34)] hover:border-[#54CE95]/60"
            : "border-[#DCE7F0] bg-[#FFFFFF] shadow-[0_8px_24px_rgba(2,22,57,0.06)] hover:border-[#145CC2]"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 px-3.5 py-2.5 border-b ${
            isDarkChrome
              ? "border-white/10 bg-[#021639]/95 text-[#C5D5EA]"
              : "border-[#DCE7F0] bg-[#F3F7FB] text-[#475569]"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-2 w-2 rounded-full bg-[#54CE95] shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono-meta text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] truncate">
              {resolvedLabel}
            </span>
            {badgeText && (
              <span
                className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em] shrink-0 ${
                  isDarkChrome
                    ? "bg-[#54CE95]/16 text-[#7CE5B5] border border-[#54CE95]/30"
                    : "bg-[#EBF3FC] text-[#145CC2] border border-[#DCE7F0]"
                }`}
              >
                {badgeText}
              </span>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1 shrink-0 text-[11.5px] font-semibold transition-colors ${
              isDarkChrome
                ? "text-[#7CC4FF] group-hover:text-[#54CE95]"
                : "text-[#145CC2] group-hover:text-[#062654]"
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect</span>
          </span>
        </div>

        <div
          className={`relative w-full overflow-hidden ${
            isDarkSurface
              ? "aspect-[2/1] bg-[#0B0F17]"
              : "aspect-[2.22/1] bg-[#FFFFFF]"
          }`}
        >
          <img
            src={capture.src}
            alt={capture.alt}
            width={capture.width}
            height={capture.height}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/35 bg-[#021639]/88 px-3 py-1.5 text-[11.5px] font-semibold text-[#FFFFFF] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
          >
            <Maximize2 className="h-3 w-3 text-[#54CE95]" />
            Inspect full capture
          </span>
        </div>
      </button>

      {showCaption && (
        <figcaption
          className={`text-[12px] leading-relaxed ${
            isDarkChrome ? "text-[#9DACCD]" : "text-[#5A6B82]"
          }`}
        >
          {capture.caption}
        </figcaption>
      )}

      <EvidenceLightboxDialog
        capture={capture}
        open={open}
        onClose={() => setOpen(false)}
      />
    </figure>
  );
}
