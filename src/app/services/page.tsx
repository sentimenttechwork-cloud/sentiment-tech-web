import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES_DATA } from "@/config/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { RevealSection } from "@/components/RevealSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IT Services & Software Development Solutions",
  description:
    "Explore Sentiment Tech's 9 core IT services: Custom Software Development, Web Development, Mobile Apps, AI & Machine Learning, Cloud Computing & DevOps, UI/UX Design, Data Analytics, Cybersecurity, and IT Consulting & Automation.",
  path: "/services",
  keywords: [
    "custom software development services",
    "web and mobile app development",
    "AI and ML development",
    "cloud computing DevOps",
    "cybersecurity consulting",
    "business process automation",
  ],
});

export default function ServicesOverviewPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sentiment Tech IT Services",
    itemListElement: SERVICES_DATA.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Our Services
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Technology Services Built for Business Reliability
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            Explore our 9 core engineering, cloud, AI, design, security, and
            business automation practices. Select any practice to view its full
            scope, architecture stack, FAQs, and delivery process.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E30613] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E30613]/25 bg-[#FFF1F2] text-[#E30613] group-hover:bg-[#E30613] group-hover:text-white transition-colors">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-display text-xs font-bold text-neutral-400">
                      {service.number}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-[#151515] group-hover:text-[#E30613] transition-colors">
                    {service.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#626262]">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-neutral-100 pt-4">
                    {service.subServices.slice(0, 4).map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-2 text-xs text-[#626262]"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#E30613] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors"
                  >
                    <span>View Full Service Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[#151515] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Not sure which solution fits best?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-300 max-w-xl">
                Share your operational goals and our team will recommend a clear
                technical roadmap.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E30613] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A8000C] shrink-0"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
