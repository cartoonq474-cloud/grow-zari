"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { VIDEO_TESTIMONIALS, type VideoTestimonialItem } from "@/data/proof";

export function VideoTestimonials({}: { tone?: "light" | "dark" }) {
  const [active, setActive] = useState<VideoTestimonialItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) {
      dialog.showModal();
    } else if (!active && dialog.open) {
      videoRef.current?.pause();
      dialog.close();
    }
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {VIDEO_TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="group border border-[#DCE7F0] bg-[#FFFFFF] rounded-[20px] shadow-[0_10px_28px_rgba(2,22,57,0.06)] overflow-hidden flex flex-col hover:-translate-y-1 transition-all"
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#021639] cursor-pointer text-left"
              aria-label={`Play video testimonial from ${item.name}`}
            >
              <img
                src={item.poster}
                alt={`${item.name}, ${item.role}`}
                width={item.posterWidth}
                height={item.posterHeight}
                loading="lazy"
                className="h-full w-full object-cover object-center opacity-95 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#021639]/38 group-hover:bg-[#021639]/22 transition-colors"
              />
              <span className="absolute top-3.5 left-3.5 text-[11.5px] font-semibold bg-[#021639]/85 text-[#FFFFFF] border border-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                {item.location} · {item.duration}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#54CE95] text-[#042433] transition-transform duration-200 group-hover:scale-105">
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </span>
              </span>
            </button>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[12.5px] font-bold bg-[#EBF3FC] text-[#145CC2]">
                    {item.initials}
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold leading-snug text-[#062654]">
                      {item.name}
                    </h3>
                    <p className="text-[13px] text-[#5A6B82]">{item.role}</p>
                  </div>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#475569]">
                  {item.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(item)}
                className="self-start text-[13.5px] font-bold text-[#145CC2] hover:text-[#0B3F8C] underline underline-offset-4 cursor-pointer"
              >
                Watch {item.duration} recording
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => {
          videoRef.current?.pause();
          setActive(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            videoRef.current?.pause();
            setActive(null);
          }
        }}
        className="m-auto w-[min(94vw,860px)] rounded-[18px] border border-[#DCE7F0] bg-[#FFFFFF] p-0 text-[#062654] shadow-2xl"
      >
        {active && (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/15 bg-[#021639] text-[#FFFFFF] px-5 py-3.5">
              <div>
                <h3 className="font-display text-[17px] font-bold">
                  {active.name}
                </h3>
                <p className="text-[12px] text-[#C5D5EA]">
                  {active.role} · {active.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  videoRef.current?.pause();
                  setActive(null);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#7CC4FF]/30 bg-[#09326B]/60 text-[#FFFFFF] hover:bg-[#09326B] cursor-pointer"
                aria-label="Close video player"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#021639]">
              <video
                ref={videoRef}
                key={active.videoSrc}
                src={active.videoSrc}
                poster={active.poster}
                controls
                playsInline
                preload="metadata"
                className="mx-auto max-h-[70vh] w-full"
              />
            </div>
            <p className="border-t border-[#DCE7F0] bg-[#FFFFFF] px-5 py-3 text-[13.5px] text-[#5A6B82]">
              {active.summary}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
