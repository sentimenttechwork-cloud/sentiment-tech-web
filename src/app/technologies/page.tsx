import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/RevealSection";
import { TechMarquee } from "@/components/TechMarquee";
import { TechnologyShowcase } from "@/components/TechnologyShowcase";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Technologies — Full-Stack, Cloud, AI & DevOps Stack",
  description:
    "Explore the technologies behind Sentiment Tech solutions: React, Next.js, TypeScript, Node.js, Python, Flutter, PostgreSQL, AWS, Azure, Google Cloud, Docker, Kubernetes, and Power BI.",
  path: "/technologies",
  keywords: [
    "Next.js TypeScript development",
    "Python AI engineering",
    "AWS Azure Google Cloud",
    "Flutter React Native mobile",
    "Docker Kubernetes DevOps",
  ],
});

export default function TechnologiesPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Technologies", href: "/technologies" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Technologies
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            The Technologies Behind Our Solutions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            We build with reliable, production-proven frameworks, databases,
            cloud platforms, and DevOps tooling selected to match each project&apos;s
            operational requirements.
          </p>
        </div>
      </section>

      <TechMarquee />

      <section className="bg-white py-16 sm:py-20">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <TechnologyShowcase />

          <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#151515]">
                Need architecture guidance for your next system?
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#626262]">
                Talk with our engineering team about stack selection and
                integration planning.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E30613] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A8000C] shrink-0"
            >
              <span>Consult Our Team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
