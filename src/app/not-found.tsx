import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="namina-light-wash pt-32 pb-24 sm:pt-36 sm:pb-32">
      <div className="gz-container max-w-2xl">
        <p className="font-mono-meta text-[12px] uppercase tracking-[0.09em] text-[#475569] mb-4">
          Error 404
        </p>
        <h1 className="font-display text-[40px] sm:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-[#062654]">
          This page does not exist.
        </h1>
        <p className="mt-5 text-[16.5px] leading-relaxed text-[#475569]">
          The URL may have changed or been mistyped. Use the links below to
          reach Grow Zari&apos;s services, industry playbooks, or contact page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14px] font-bold text-[#042433] hover:bg-[#5AD59D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] px-5 py-3 text-[14px] font-semibold text-[#062654] hover:border-[#145CC2] transition-colors"
          >
            View services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] px-5 py-3 text-[14px] font-semibold text-[#062654] hover:border-[#145CC2] transition-colors"
          >
            Contact team
          </Link>
        </div>
      </div>
    </section>
  );
}
