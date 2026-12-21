import type { Metadata } from "next";
import { InsightsExplorer } from "@/components/InsightsExplorer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights — Software Engineering, AI & Operations Blog",
  description:
    "Read Sentiment Tech editorial guides on custom software development, AI in business operations, cloud computing, recruitment automation, and UI/UX design.",
  path: "/insights",
  keywords: [
    "software engineering blog",
    "AI in business operations",
    "choosing startup tech stack",
    "benefits of custom software",
  ],
});

export default function InsightsPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Insights", href: "/insights" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Insights &amp; Editorial
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Practical Perspectives on Software &amp; Operations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            Guides and technical notes covering custom software architecture, AI
            automation, cloud infrastructure, and UI/UX systems.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsExplorer />
        </div>
      </section>
    </>
  );
}
