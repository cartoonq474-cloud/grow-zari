"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import {
  assetPath,
  siteConfig,
  IT_SERVICE_NAV,
  MARKETING_SERVICE_NAV,
  INDUSTRY_NAV,
} from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(
    null
  );
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const isActive = (prefix: string) =>
    pathname === prefix || (prefix !== "/" && pathname.startsWith(`${prefix}/`));

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-50 pt-3 pointer-events-none"
    >
      <div className="gz-container">
        <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-full border border-[#7CC4FF]/22 bg-[#011842]/92 backdrop-blur-md pl-5 pr-2.5 py-2 shadow-[0_14px_34px_rgba(1,14,38,0.45)]">
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="Grow Zari home"
          >
            <img
              src={assetPath("/assets/growzari-logo.png")}
              alt="Grow Zari"
              width={1024}
              height={172}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6"
          >
            <Link
              href="/about"
              className={`text-[13.5px] font-medium transition-colors ${
                isActive("/about")
                  ? "text-[#54CE95]"
                  : "text-[#C5D5EA] hover:text-[#FFFFFF]"
              }`}
            >
              About
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                onClick={() =>
                  setOpenMenu(openMenu === "services" ? null : "services")
                }
                className={`flex items-center gap-1 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive("/services") || openMenu === "services"
                    ? "text-[#54CE95]"
                    : "text-[#C5D5EA] hover:text-[#FFFFFF]"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div className="absolute left-0 top-full pt-4 w-[520px]">
                  <div className="bg-[#FFFFFF] border border-[#DCE7F0] rounded-[16px] shadow-[0_20px_48px_rgba(2,22,57,0.22)] overflow-hidden p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-display text-[11px] font-bold uppercase tracking-[0.07em] text-[#145CC2] px-3 py-1.5">
                          IT &amp; Engineering
                        </p>
                        <ul className="space-y-0.5">
                          {IT_SERVICE_NAV.map((item) => (
                            <li key={item.slug}>
                              <Link
                                href={`/services/${item.slug}`}
                                className="block rounded-[10px] px-3 py-2 text-[13.5px] font-medium text-[#062654] hover:bg-[#EBF3FC] hover:text-[#145CC2] transition-colors"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-display text-[11px] font-bold uppercase tracking-[0.07em] text-[#0E6E4E] px-3 py-1.5">
                          Marketing &amp; Growth
                        </p>
                        <ul className="space-y-0.5">
                          {MARKETING_SERVICE_NAV.map((item) => (
                            <li key={item.slug}>
                              <Link
                                href={`/services/${item.slug}`}
                                className="block rounded-[10px] px-3 py-2 text-[13.5px] font-medium text-[#062654] hover:bg-[#E5F7EE] hover:text-[#0E6E4E] transition-colors"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#DCE7F0] px-3 flex items-center justify-between">
                      <span className="text-[12px] text-[#5A6B82]">
                        One team across code, SEO, social &amp; video.
                      </span>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#145CC2] hover:text-[#0B3F8C]"
                      >
                        All 7 Services <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "industries"}
                onClick={() =>
                  setOpenMenu(openMenu === "industries" ? null : "industries")
                }
                className={`flex items-center gap-1 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive("/industries") || openMenu === "industries"
                    ? "text-[#54CE95]"
                    : "text-[#C5D5EA] hover:text-[#FFFFFF]"
                }`}
              >
                Industries
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "industries" && (
                <div className="absolute left-0 top-full pt-4 w-[270px]">
                  <div className="bg-[#FFFFFF] border border-[#DCE7F0] rounded-[16px] shadow-[0_20px_48px_rgba(2,22,57,0.22)] overflow-hidden p-3">
                    <ul className="space-y-0.5">
                      {INDUSTRY_NAV.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/industries/${item.slug}`}
                            className="block rounded-[10px] px-3 py-2 text-[13.5px] font-medium text-[#062654] hover:bg-[#EBF3FC] hover:text-[#145CC2] transition-colors"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 pt-2.5 border-t border-[#DCE7F0] px-3">
                      <Link
                        href="/industries"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#145CC2] hover:text-[#0B3F8C]"
                      >
                        All Industries <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/growth-stack"
              className={`text-[13.5px] font-medium transition-colors ${
                isActive("/growth-stack")
                  ? "text-[#54CE95]"
                  : "text-[#C5D5EA] hover:text-[#FFFFFF]"
              }`}
            >
              How We Work
            </Link>
            <Link
              href="/case-studies"
              className={`text-[13.5px] font-medium transition-colors ${
                isActive("/case-studies")
                  ? "text-[#54CE95]"
                  : "text-[#C5D5EA] hover:text-[#FFFFFF]"
              }`}
            >
              Work
            </Link>
            <Link
              href="/insights"
              className={`text-[13.5px] font-medium transition-colors ${
                isActive("/insights")
                  ? "text-[#54CE95]"
                  : "text-[#C5D5EA] hover:text-[#FFFFFF]"
              }`}
            >
              Insights
            </Link>
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <Link href="/contact" className="namina-btn-primary">
              <span>Discuss Your Project</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-[#7CC4FF]/30 bg-[#09326B]/60 px-3.5 py-2 text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span>Menu</span>
            {mobileOpen ? (
              <X className="h-4 w-4 text-[#54CE95]" />
            ) : (
              <Menu className="h-4 w-4 text-[#54CE95]" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mt-2.5 rounded-[20px] border border-[#7CC4FF]/25 bg-[#021639] text-[#FFFFFF] max-h-[calc(100vh-92px)] overflow-y-auto shadow-[0_22px_50px_rgba(1,14,38,0.6)] p-6 space-y-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14.5px] font-semibold">
              <Link href="/about" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                About
              </Link>
              <Link href="/growth-stack" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                How We Work
              </Link>
              <Link href="/case-studies" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                Case Studies
              </Link>
              <Link href="/reviews" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                Reviews
              </Link>
              <Link href="/insights" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                Insights
              </Link>
              <Link href="/contact" className="py-2 border-b border-white/10 hover:text-[#54CE95]">
                Contact
              </Link>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.07em] text-[#7CC4FF]">
                  IT &amp; Engineering
                </p>
                <Link href="/services" className="text-[12px] font-semibold text-[#54CE95]">
                  All Services
                </Link>
              </div>
              <ul className="space-y-1">
                {IT_SERVICE_NAV.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block text-[14px] text-[#C5D5EA] hover:text-[#FFFFFF] py-1"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.07em] text-[#54CE95] mb-2">
                Marketing &amp; Growth
              </p>
              <ul className="space-y-1">
                {MARKETING_SERVICE_NAV.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block text-[14px] text-[#C5D5EA] hover:text-[#FFFFFF] py-1"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.07em] text-[#7CC4FF]">
                  Industries
                </p>
                <Link href="/industries" className="text-[12px] font-semibold text-[#54CE95]">
                  All Verticals
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {INDUSTRY_NAV.map((i) => (
                  <Link
                    key={i.slug}
                    href={`/industries/${i.slug}`}
                    className="text-[14px] text-[#C5D5EA] hover:text-[#FFFFFF] py-1"
                  >
                    {i.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-3">
              <Link href="/contact" className="namina-btn-primary w-full justify-between">
                <span>Discuss Your Project</span>
                <span className="namina-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <div className="flex flex-col gap-1 text-[13px] text-[#9DACCD]">
                <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a>
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
