import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { INSIGHTS_DATA } from "@/config/insights";
import { COMPANY_CONFIG } from "@/config/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return INSIGHTS_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_DATA.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    keywords: [article.category, article.title, "Sentiment Tech insights"],
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS_DATA.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: `${SITE_URL}/insights/${article.slug}`,
    datePublished: "2024-01-01",
    dateModified: "2026-01-01",
    author: {
      "@type": "Organization",
      name: COMPANY_CONFIG.brand.displayName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY_CONFIG.brand.displayName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/sentiment-tech-logo.png`,
      },
    },
  };

  const related = INSIGHTS_DATA.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <>
      <JsonLd data={articleSchema} />
      <article className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.title, href: `/insights/${article.slug}` },
            ]}
          />
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#626262] hover:text-[#E30613] transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className="flex items-center gap-3 text-xs mb-4">
            <span className="rounded-full bg-[#FFF1F2] px-3 py-1 font-semibold text-[#E30613]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#626262]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151515] leading-[1.15]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg text-[#626262] leading-relaxed border-b border-neutral-200 pb-8">
            {article.excerpt}
          </p>

          <div className="mt-8 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#151515]">
                  {section.heading}
                </h2>
                <p className="text-base leading-relaxed text-[#626262]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#F7F8FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#151515] mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-xl border border-neutral-200 bg-white p-6 hover:border-[#E30613] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#E30613]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#151515] group-hover:text-[#E30613] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#151515] group-hover:text-[#E30613]">
                  <span>Read more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
