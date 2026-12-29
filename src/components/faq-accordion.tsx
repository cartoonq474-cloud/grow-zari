import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/schema";

export function FaqAccordion({ items }: { items: FaqItem[]; tone?: "light" | "dark" }) {
  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => (
        <details
          key={item.question}
          className="group bg-[#FFFFFF] rounded-[16px] border border-[#DCE7F0] shadow-[0_8px_24px_rgba(2,22,57,0.04)]"
          open={idx === 0}
        >
          <summary className="flex w-full cursor-pointer items-center justify-between gap-5 px-6 py-5 text-left">
            <span className="font-display text-[16px] font-bold leading-snug text-[#062654] group-hover:text-[#145CC2] transition-colors">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5F7EE] text-[#0E6E4E] shrink-0 transition-transform duration-200 group-open:rotate-45 group-open:bg-[#54CE95] group-open:text-[#042433]"
            >
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <div className="px-6 pb-6 pr-12 max-w-[70ch]">
            <p className="text-[14.5px] leading-[1.68] text-[#475569]">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
