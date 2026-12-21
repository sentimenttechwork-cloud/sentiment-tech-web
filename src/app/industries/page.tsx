import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES_DATA, type IndustryItem } from "@/config/industries";
import { RevealSection } from "@/components/RevealSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries — Domain-Tailored Software & IT Solutions",
  description:
    "Explore Sentiment Tech's industry software solutions across Healthcare, Education, Banking & Finance, E-Commerce, Travel & Hospitality, Recruitment & HR, Real Estate, Manufacturing, Logistics, and Retail.",
  path: "/industries",
  keywords: [
    "healthcare software solutions",
    "EdTech LMS development",
    "fintech workflow automation",
    "e-commerce platforms",
    "manufacturing ERP software",
  ],
});

function IndustryVisual({ item }: { item: IndustryItem }) {
  return (
    <div className="relative h-44 w-full overflow-hidden bg-[#151515]">
      {/* Zooming visual layer on card hover */}
      <svg
        viewBox="0 0 400 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      >
        <rect width="400" height="180" fill="#151515" />
        <defs>
          <pattern
            id={`grid-${item.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="180" fill={`url(#grid-${item.id})`} />
        {item.patternType === "nodes" && (
          <>
            <path d="M60 120 L160 65 L260 110 L340 50" stroke="#E30613" strokeWidth="2" />
            <circle cx="60" cy="120" r="6" fill="#FFFFFF" />
            <circle cx="160" cy="65" r="7" fill="#E30613" />
            <circle cx="260" cy="110" r="6" fill="#FFFFFF" />
            <circle cx="340" cy="50" r="7" fill="#E30613" />
          </>
        )}
        {item.patternType === "bars" && (
          <>
            <rect x="70" y="95" width="32" height="55" rx="4" fill="#262626" />
            <rect x="120" y="70" width="32" height="80" rx="4" fill="#E30613" />
            <rect x="170" y="82" width="32" height="68" rx="4" fill="#404040" />
            <rect x="220" y="50" width="32" height="100" rx="4" fill="#E30613" />
            <rect x="270" y="64" width="32" height="86" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
          </>
        )}
        {item.patternType === "grid" && (
          <>
            <rect x="64" y="42" width="74" height="44" rx="6" stroke="#E30613" strokeWidth="1.5" fill="#262626" />
            <rect x="162" y="42" width="74" height="44" rx="6" stroke="#626262" strokeWidth="1.5" fill="#262626" />
            <rect x="260" y="42" width="74" height="44" rx="6" stroke="#626262" strokeWidth="1.5" fill="#262626" />
            <rect x="64" y="100" width="172" height="38" rx="6" stroke="#626262" strokeWidth="1.5" fill="#262626" />
            <rect x="260" y="100" width="74" height="38" rx="6" fill="#E30613" />
          </>
        )}
        {item.patternType === "orbit" && (
          <>
            <circle cx="200" cy="90" r="62" stroke="#404040" strokeDasharray="4 4" />
            <circle cx="200" cy="90" r="36" stroke="#E30613" strokeWidth="1.5" />
            <circle cx="200" cy="90" r="12" fill="#E30613" />
            <circle cx="262" cy="90" r="5" fill="#FFFFFF" />
            <circle cx="152" cy="48" r="5" fill="#FFFFFF" />
          </>
        )}
        {item.patternType === "waves" && (
          <>
            <path d="M20 110 C100 60, 180 140, 260 80 C310 45, 350 75, 380 60" stroke="#E30613" strokeWidth="2.5" />
            <path d="M20 132 C110 85, 190 155, 280 100 C330 70, 360 95, 380 85" stroke="#626262" strokeWidth="1.5" />
          </>
        )}
      </svg>

      {/* Gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/40 to-transparent group-hover:from-[#E30613]/85 group-hover:via-[#151515]/50 transition-colors duration-300"
      />

      <span className="absolute top-3.5 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#151515]">
        {item.accentTag}
      </span>
      <h2 className="absolute bottom-3.5 left-4 right-4 font-display text-xl font-bold text-white">
        {item.name}
      </h2>
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Industries
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Technology Solutions Across Industries
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            We tailor software platforms, portals, and workflow automation to
            the operational realities of each sector.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_DATA.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-24 group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xs transition-all duration-300 hover:border-[#E30613] hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <IndustryVisual item={item} />
                  <div className="p-6">
                    <p className="text-sm font-semibold text-[#151515]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.solutions.map((sol) => (
                        <li
                          key={sol}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#626262]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-neutral-100">
                  <Link
                    href={`/contact?industry=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors"
                  >
                    <span>Discuss {item.name} Solutions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </section>
    </>
  );
}
