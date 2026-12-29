import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

export const metadata = createPageMetadata({
  title: "About Grow Zari & Founder Bishal Oli | Kathmandu & Global",
  description:
    "Grow Zari was founded by Bishal Oli in Kathmandu to unite web engineering, mobile apps, semantic SEO, digital marketing, social media, and video editing.",
  path: "/about",
});

const CAREER_TIMELINE = [
  {
    period: "Jan 2026 – Present",
    role: "Founder & CEO",
    org: "Grow Zari",
    detail:
      "Founded Grow Zari to deliver integrated IT and marketing growth stacks — combining web design, web development, mobile apps, semantic SEO, digital marketing, social media, and video editing for Nepal and global markets.",
  },
  {
    period: "Jul 2025 – Jun 2026",
    role: "Senior Semantic SEO Strategist",
    org: "One Percent Digital",
    detail:
      "Led semantic strategy, entity research, and campaign development alongside SEO managers, content teams, and marketing specialists in an ROI-focused SEO, GEO, and lead-generation environment.",
  },
  {
    period: "Jun 2024 – Jun 2025",
    role: "SEO Specialist",
    org: "Splendour Group Pvt. Ltd.",
    detail:
      "Progressed from SEO intern to specialist, collaborating across research, content architecture, on-page SEO, and campaign delivery.",
  },
  {
    period: "Jun 2022 – May 2024",
    role: "Digital Marketer",
    org: "Mindrisers Institute of Technology",
    detail:
      "Worked across content writing, graphic design, and paid advertising for IT-sector businesses before specializing in technical and semantic SEO.",
  },
] as const;

const RECOGNITION = [
  "Featured SEO Speaker — DevOps Connect Pokhara (2025)",
  "AI SEO Content Writing Winner — SEO Conference Nepal (2025)",
  "Mentor & Contributor — Orka Socials (The SEO Inner Circle)",
  "Contributor — SEO Aware Nepal campaign",
] as const;

const PUBLICATIONS = [
  { num: "01", title: "SEO for Trekking Businesses", track: "Travel & Trekking SEO" },
  { num: "02", title: "AI SEO for Beginners", track: "AI Search Visibility" },
  { num: "03", title: "Vibe Coding for Dummies", track: "AI Engineering Workflows" },
  { num: "04", title: "Agentic SEO for Beginners", track: "Agentic Systems" },
  { num: "05", title: "Monetization Methods for SEOs", track: "Growth & Strategy" },
] as const;

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-22">
        <div className="gz-container space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#54CE95]">
                About Grow Zari
              </p>
              <h1 className="font-display text-[38px] sm:text-[52px] font-bold tracking-[-0.03em] leading-[1.05]">
                A researcher&apos;s approach to engineering and organic growth.
              </h1>
              <p className="text-[17px] leading-[1.7] text-[#C5D5EA] max-w-[60ch]">
                Grow Zari was founded by {siteConfig.founder.name} in Kathmandu
                to solve a persistent agency problem: SEO and marketing
                campaigns kept stalling inside slow, poorly structured websites
                owned by separate vendors. Putting IT engineering and marketing
                on one team removes that bottleneck.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D]"
                >
                  Work with Grow Zari <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.founder.consultancyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#7CC4FF]/35 bg-[#09326B]/55 px-5 py-3 rounded-full text-[14.5px] font-semibold text-[#FFFFFF] hover:border-[#145CC2]"
                >
                  seoexpertkathmandu.com <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#DCE7F0] bg-[#FFFFFF] p-2.5 rounded-[4px]">
                <div className="aspect-[4/5] overflow-hidden rounded-[2px]">
                  <img
                    src={siteConfig.founder.aboutPhoto}
                    alt="Bishal Oli, Founder and CEO of Grow Zari"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 px-1.5 flex items-center justify-between font-mono-meta text-[12px]">
                  <span className="text-[#062654]">{siteConfig.founder.name} · Founder &amp; CEO</span>
                  <span className="text-[#145CC2] font-semibold">Est. 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/15 pt-8 mt-8">
            {siteConfig.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-display text-[34px] font-bold text-[#FFFFFF] tabular-nums">
                  {m.value}
                </p>
                <p className="text-[13.5px] text-[#C5D5EA] mt-1">{m.label}</p>
                <p className="font-mono-meta text-[11px] text-[#9DACCD] mt-0.5">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER TIMELINE */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
              Background
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#062654]">
              Four years across digital marketing, SEO, and growth systems.
            </h2>
            <p className="text-[15px] text-[#475569]">
              4+ years spans digital marketing and specialist SEO combined — not
              four years exclusively in senior SEO roles.
            </p>
          </div>

          <div className="divide-y divide-[#DCE7F0] border-t border-b border-[#DCE7F0]">
            {CAREER_TIMELINE.map((item) => (
              <div
                key={item.org}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
              >
                <p className="lg:col-span-3 font-mono-meta text-[12.5px] text-[#145CC2]">
                  {item.period}
                </p>
                <div className="lg:col-span-3">
                  <h3 className="font-display text-[19px] font-semibold text-[#062654]">
                    {item.role}
                  </h3>
                  <p className="text-[14px] text-[#475569] font-medium">
                    {item.org}
                  </p>
                </div>
                <p className="lg:col-span-6 text-[15px] leading-relaxed text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEAKING, PHOTOS & RECOGNITION */}
      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-20">
        <div className="gz-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono-meta text-[11.5px] uppercase tracking-[0.09em] text-[#475569]">
                Speaking &amp; Community
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#062654]">
                Active inside Nepal&apos;s SEO and engineering community.
              </h2>
              <ul className="space-y-3 border-t border-[#DCE7F0] pt-5 text-[15px] text-[#475569]">
                {RECOGNITION.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="font-mono-meta text-[#145CC2] shrink-0">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 space-y-1.5 text-[13.5px] text-[#475569]">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#062654]">
                  Academic Background
                </p>
                <p>B.Sc. (ongoing, 2nd Year) · Tribhuvan University</p>
                <p>+2 Science · Padmodaya Public Model Secondary School, Dang</p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <figure className="border border-[#DCE7F0] bg-[#F3F7FB] p-2 rounded-[4px]">
                <div className="aspect-[4/3] overflow-hidden rounded-[2px]">
                  <img
                    src={siteConfig.founder.speakingPhoto}
                    alt="Bishal Oli speaking on SEO strategy"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-2.5 pb-1 px-1 font-mono-meta text-[11.5px] text-[#475569]">
                  Speaking &amp; workshops · Kathmandu &amp; Pokhara
                </figcaption>
              </figure>
              <figure className="border border-[#DCE7F0] bg-[#F3F7FB] p-2 rounded-[4px]">
                <div className="aspect-[4/3] overflow-hidden rounded-[2px]">
                  <img
                    src={siteConfig.founder.conferencePhoto}
                    alt="Bishal Oli at SEO conference in Nepal"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-2.5 pb-1 px-1 font-mono-meta text-[11.5px] text-[#475569]">
                  SEO Conference Nepal · 2025
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="border-t border-[#DCE7F0] pt-12 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-[24px] font-bold text-[#062654]">
                Publications &amp; Educational Topics
              </h2>
              <span className="font-mono-meta text-[11px] text-[#475569]">
                Supplied list · publication links pending
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PUBLICATIONS.map((pub) => (
                <div
                  key={pub.num}
                  className="border border-[#DCE7F0] bg-[#FFFFFF] rounded-[4px] p-4 space-y-2"
                >
                  <span className="font-mono-meta text-[11px] text-[#145CC2]">
                    {pub.num}
                  </span>
                  <h3 className="font-display text-[15.5px] font-semibold leading-snug text-[#062654]">
                    {pub.title}
                  </h3>
                  <p className="font-mono-meta text-[10.5px] text-[#475569]">
                    {pub.track}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] text-[#062654] py-16">
        <div className="gz-container flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[28px] font-bold">
              Markets served from Kathmandu worldwide.
            </h2>
            <p className="text-[15px] text-[#475569]">
              {siteConfig.markets.join(" · ")} — across direct client retainers,
              build projects, and white-label agency partnerships.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14.5px] font-bold text-[#042433] hover:bg-[#5AD59D]"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center rounded-[4px] border border-[#DCE7F0] px-4 py-3 text-[14px] text-[#062654]"
            >
              Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
