import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return createPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/insights/${article.slug}`,
    ogType: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: article.category, path: `/insights/${article.slug}` },
  ];

  const others = INSIGHTS.filter((a) => a.slug !== article.slug);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildArticleSchema({
          title: article.title,
          description: article.seoDescription,
          slug: article.slug,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          category: article.category,
        })}
      />

      <article>
        <header className="namina-fluted-bg text-[#FFFFFF] pt-[128px] lg:pt-[140px] pb-16 lg:pb-20">
          <div className="gz-container max-w-4xl">
            <Breadcrumbs items={breadcrumbs} tone="dark" />
            <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[12px] text-[#54CE95] mb-4">
              <span>{article.category}</span>
              <span className="text-[#475569]">/</span>
              <span className="text-[#475569]">{article.readTime}</span>
              <span className="text-[#475569]">/</span>
              <span className="text-[#475569]">
                Updated {article.updatedAt}
              </span>
            </div>
            <h1 className="font-display text-[34px] sm:text-[48px] font-bold tracking-[-0.03em] leading-[1.08]">
              {article.title}
            </h1>
            <p className="mt-5 text-[17.5px] leading-[1.68] text-[#C5D5EA] max-w-[66ch]">
              {article.excerpt}
            </p>
            <div className="mt-7 pt-5 border-t border-[#DCE7F0] flex items-center gap-3.5">
              <img
                src={siteConfig.founder.portrait}
                alt={siteConfig.founder.name}
                className="h-10 w-10 rounded-full object-cover object-top border border-[#DCE7F0]"
              />
              <div>
                <p className="text-[14px] font-semibold text-[#FFFFFF]">
                  {siteConfig.founder.name}
                </p>
                <p className="font-mono-meta text-[11.5px] text-[#9DACCD]">
                  Founder &amp; CEO, Grow Zari · Kathmandu
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-[#FFFFFF] border-b border-[#DCE7F0] py-16 lg:py-20">
          <div className="gz-container max-w-4xl space-y-10">
            {/* Direct summary in top 20% with primary parent-hub link */}
            <aside className="border-l-2 border-[#145CC2] bg-[#F3F7FB] border border-[#DCE7F0] rounded-r-[4px] p-6 space-y-2">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#145CC2]">
                Short Answer
              </p>
              <p className="text-[15.5px] leading-[1.7] text-[#062654]">
                {article.directAnswer}{" "}
                <Link
                  href={article.primaryTargetPath}
                  className="font-semibold text-[#145CC2] underline underline-offset-4"
                >
                  Explore {article.primaryTargetLabel}
                </Link>
                .
              </p>
            </aside>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] leading-snug text-[#062654]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 32)}
                    className="text-[16.5px] leading-[1.78] text-[#475569] max-w-[70ch]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 border-t border-b border-[#DCE7F0] py-5 max-w-[70ch]">
                    {section.bullets.map((b) => (
                      <li
                        key={b.slice(0, 24)}
                        className="flex gap-3 text-[15.5px] leading-[1.7] text-[#475569]"
                      >
                        <span className="font-mono-meta text-[#145CC2] shrink-0">
                          —
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.linkAfter && (
                  <p className="text-[16px] leading-[1.75] text-[#475569] max-w-[70ch]">
                    {section.linkAfter.prefix}
                    <Link
                      href={section.linkAfter.href}
                      className="font-semibold text-[#145CC2] underline underline-offset-4 hover:text-[#54CE95]"
                    >
                      {section.linkAfter.anchor}
                    </Link>
                    {section.linkAfter.suffix}
                  </p>
                )}
              </section>
            ))}

            <div className="border-t border-[#DCE7F0] pt-8 space-y-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                Connected Pages
              </p>
              <div className="flex flex-wrap gap-2.5">
                {article.relatedPaths.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-[3px] border border-[#DCE7F0] bg-[#F3F7FB] px-3.5 py-2 text-[13.5px] font-semibold text-[#062654] hover:border-[#145CC2] hover:text-[#145CC2] transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-[#F3F7FB] border-b border-[#DCE7F0] py-16">
        <div className="gz-container max-w-4xl space-y-6">
          <h2 className="font-display text-[24px] font-bold text-[#062654]">
            More field notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/insights/${o.slug}`}
                className="group border border-[#DCE7F0] bg-[#F3F7FB] rounded-[4px] p-5 space-y-2 hover:border-[#145CC2] transition-colors"
              >
                <p className="font-mono-meta text-[11px] text-[#475569]">
                  {o.category}
                </p>
                <h3 className="font-display text-[17px] font-semibold leading-snug text-[#062654] group-hover:text-[#145CC2]">
                  {o.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] text-[#062654] py-14">
        <div className="gz-container max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-[24px] font-bold">
              Facing this constraint on your own website?
            </h2>
            <p className="text-[14.5px] text-[#475569] mt-1">
              Send your URL for a plain technical and growth scope review.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#54CE95] px-5 py-3 rounded-full text-[14px] font-bold text-[#042433] hover:bg-[#5AD59D] shrink-0"
          >
            Discuss your site <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
