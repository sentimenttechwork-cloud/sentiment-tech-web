import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_DATA } from "@/config/services";
import { INSIGHTS_DATA } from "@/config/insights";
import { COMPANY_CONFIG } from "@/config/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sitemap",
  description: "Full page directory for the Sentiment Tech corporate website.",
  path: "/site-map",
});

export default function HtmlSitemapPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: "Sitemap", href: "/site-map" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Directory
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#151515]">
            Website Sitemap
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="font-display text-lg font-bold text-[#151515] mb-4">
              Main Pages
            </h2>
            <ul className="space-y-2.5 text-sm text-[#626262]">
              {COMPANY_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#E30613]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy" className="hover:text-[#E30613]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#E30613]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-[#E30613]">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-[#151515] mb-4">
              Service Pages
            </h2>
            <ul className="space-y-2.5 text-sm text-[#626262]">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#E30613]"
                  >
                    {service.number}. {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-[#151515] mb-4">
              Insights Articles
            </h2>
            <ul className="space-y-2.5 text-sm text-[#626262]">
              {INSIGHTS_DATA.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="hover:text-[#E30613]"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
