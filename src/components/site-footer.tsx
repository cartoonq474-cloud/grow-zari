import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  assetPath,
  siteConfig,
  IT_SERVICE_NAV,
  MARKETING_SERVICE_NAV,
  INDUSTRY_NAV,
} from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F4FAF8] pt-6 pb-8">
      <div className="gz-container">
        <div className="namina-fluted-bg text-[#FFFFFF] rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(2,22,57,0.22)]">
          {/* Top CTA Row inside Footer Card */}
          <div className="px-7 sm:px-12 pt-12 pb-10 border-b border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.15]">
                Have a growth plan for your business?
              </h2>
              <p className="text-[15px] text-[#C5D5EA]">
                Let&apos;s pair the right web engineering, SEO, and creative
                stack — starting with one clear conversation.
              </p>
            </div>
            <Link href="/contact" className="namina-btn-primary shrink-0">
              <span>Discuss Your Project</span>
              <span className="namina-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Main Columns */}
          <div className="px-7 sm:px-12 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/12">
            <div className="lg:col-span-4 space-y-5">
              <Link
                href="/"
                className="inline-flex items-center"
                aria-label="Grow Zari home"
              >
                <img
                  src={assetPath("/assets/growzari-logo-footer.png")}
                  alt="Grow Zari"
                  width={1024}
                  height={188}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </Link>
              <p className="text-[14px] leading-relaxed text-[#C5D5EA] max-w-sm">
                IT engineering and search-led marketing operating as one team.
                Founded by {siteConfig.founder.name} in Kathmandu, Nepal,
                serving Nepal and global markets.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  { label: "LinkedIn", href: siteConfig.socials.linkedin },
                  { label: "Facebook", href: siteConfig.socials.facebook },
                  { label: "Instagram", href: siteConfig.socials.instagram },
                  { label: "X", href: siteConfig.socials.x },
                  { label: "TikTok", href: siteConfig.socials.tiktok },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#7CC4FF]/25 bg-[#09326B]/45 px-3 py-1.5 text-[12px] font-medium text-[#C5D5EA] hover:border-[#54CE95] hover:text-[#FFFFFF] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#7CC4FF] mb-4">
                Menu
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#C5D5EA]">
                <li>
                  <Link href="/about" className="hover:text-[#54CE95] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/growth-stack" className="hover:text-[#54CE95] transition-colors">
                    How We Work
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="hover:text-[#54CE95] transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-[#54CE95] transition-colors">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="hover:text-[#54CE95] transition-colors">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#54CE95] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#7CC4FF] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#C5D5EA]">
                {[...IT_SERVICE_NAV, ...MARKETING_SERVICE_NAV].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="hover:text-[#54CE95] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#7CC4FF] mb-4">
                Contact
              </h3>
              <ul className="space-y-3.5 text-[14px] text-[#C5D5EA]">
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#09326B]/80 border border-[#7CC4FF]/25 text-[#54CE95] shrink-0">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-[#FFFFFF] transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#09326B]/80 border border-[#7CC4FF]/25 text-[#54CE95] shrink-0">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#09326B]/80 border border-[#7CC4FF]/25 text-[#54CE95] shrink-0">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>Kathmandu, Nepal · Global</span>
                </li>
              </ul>
              <div className="pt-2">
                <a
                  href={siteConfig.founder.consultancyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#54CE95] hover:underline underline-offset-4"
                >
                  seoexpertkathmandu.com <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Industries strip */}
          <div className="px-7 sm:px-12 py-5 border-b border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[12.5px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[#7CC4FF] font-bold uppercase tracking-[0.07em] text-[11px]">
                Industries:
              </span>
              {INDUSTRY_NAV.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="text-[#C5D5EA] hover:text-[#54CE95] transition-colors"
                >
                  {ind.label}
                </Link>
              ))}
            </div>
            <a
              href={siteConfig.socials.googleBusiness}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#54CE95] font-semibold shrink-0 hover:underline"
            >
              Google Reviews 5.0/5 <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Dark Fluted Legal Bar */}
          <div className="px-7 sm:px-12 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12.5px] text-[#9DACCD]">
            <p>© {year} {siteConfig.name}. All rights reserved.</p>
            <p>Markets served: NP · US · UK · DE · AU · PT</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
