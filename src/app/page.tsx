import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { buildPageMetadata } from "@/lib/seo";
import { AnimatedTechGrid } from "@/components/AnimatedTechGrid";
import { TypingHeadline } from "@/components/TypingHeadline";
import { MagneticButton } from "@/components/MagneticButton";
import { TechMarquee } from "@/components/TechMarquee";
import { ProductShowcase } from "@/components/ProductShowcase";
import { StaggeredServiceGrid } from "@/components/StaggeredServiceGrid";
import { UseCaseCarousel } from "@/components/UseCaseCarousel";
import { ApproachPipeline } from "@/components/ApproachPipeline";
import { AudienceSplitCTA } from "@/components/AudienceSplitCTA";
import { LatestInsightsCarousel } from "@/components/LatestInsightsCarousel";
import { FinalConvergenceCTA } from "@/components/FinalConvergenceCTA";
import { RevealSection } from "@/components/RevealSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software Development, AI Solutions & IT Services",
  description:
    "Sentiment Tech builds scalable custom software, web and mobile applications, AI and machine learning systems, cloud infrastructure, and automated business workflows for startups, SMEs, and enterprises.",
  path: "/",
  keywords: [
    "custom software development company",
    "enterprise web application development",
    "AI automation services",
    "cloud DevOps consulting",
    "IT and business operations",
  ],
});

export default function HomePage() {
  const { hero, homeAbout, whyChooseUs, developmentProcess } = COMPANY_CONFIG;

  return (
    <>
      {/* 1. Full-Screen Minimalist Hero over 480-Particle Antigravity Flow Field */}
      <section className="relative min-h-[calc(100vh-110px)] flex items-center justify-center overflow-hidden bg-white border-b border-neutral-200">
        <AnimatedTechGrid />

        {/* Soft central red ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 214, 217, 0.38) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E30613]/20 bg-white/90 backdrop-blur-xs px-4 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#E30613]" />
              <span className="text-xs font-semibold tracking-wide text-[#151515]">
                Sentiment Tech • {COMPANY_CONFIG.brand.tagline}
              </span>
            </div>

            <TypingHeadline
              text={hero.headline}
              className="font-display text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.035em] text-[#151515] leading-[1.06]"
            />

            <p className="mx-auto text-base sm:text-xl leading-relaxed text-[#626262] max-w-2xl">
              {hero.description}
            </p>

            {/* Rounded Pill CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <MagneticButton>
                <Link
                  href={hero.primaryCta.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#E30613] px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#A8000C] active:scale-[0.98]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href={hero.secondaryCta.href}
                  className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white/90 backdrop-blur-xs px-8 py-4 text-sm sm:text-base font-semibold text-[#151515] transition-all duration-200 hover:border-[#E30613] hover:text-[#E30613] active:scale-[0.98]"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual-Track Live Technology Running Marquee */}
      <TechMarquee />

      {/* 3. Oversized Statement & About Company Section */}
      <section className="bg-white py-24 sm:py-32 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            About Sentiment Tech
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] text-[#151515] leading-[1.12]">
            {homeAbout.heading}
          </h2>
          <div className="mx-auto max-w-3xl space-y-4 text-base sm:text-lg leading-relaxed text-[#626262]">
            {homeAbout.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[#151515] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E30613]"
              >
                <span>{homeAbout.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
            >
              <span>Industries We Serve</span>
            </Link>
            <Link
              href="/technologies"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
            >
              <span>Our Technology Stack</span>
            </Link>
          </div>
        </RevealSection>
      </section>

      {/* 4. Product & Platform Capabilities Showcase */}
      <section className="bg-white py-24 sm:py-28 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductShowcase />
        </div>
      </section>

      {/* 5. Our Services Section — 3-Column Interactive Grid */}
      <section className="bg-[#F7F8FA] py-24 sm:py-28 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
                Our Services
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-[42px] lg:text-[46px] font-bold tracking-tight text-[#151515] leading-[1.12]">
                Technology Services for Modern Businesses
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors shrink-0"
            >
              <span>All 9 Service Practices</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <StaggeredServiceGrid />
        </div>
      </section>

      {/* 6. Use Cases / Concept Work Carousel */}
      <section className="bg-white py-24 sm:py-28 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <UseCaseCarousel />
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section className="bg-[#F7F8FA] py-24 sm:py-28 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-bold tracking-tight text-[#151515] leading-[1.12]">
              {whyChooseUs.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.items.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-250 hover:-translate-y-1 hover:border-[#E30613]/60 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#151515]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#626262]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 8. Our Development Process — 7-Step GSAP Horizontal Timeline */}
      <section className="bg-white py-24 sm:py-28 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              Our Development Process
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-bold tracking-tight text-[#151515] leading-[1.12]">
              Structured From Discovery to Ongoing Support
            </h2>
          </RevealSection>

          <ApproachPipeline steps={developmentProcess} />
        </div>
      </section>

      {/* 9. Audience-Based Split-Screen CTA */}
      <section className="bg-white py-20 sm:py-24 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AudienceSplitCTA />
        </RevealSection>
      </section>

      {/* 10. Latest Insights Horizontal Carousel */}
      <section className="bg-[#F7F8FA] py-20 sm:py-24 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LatestInsightsCarousel />
        </RevealSection>
      </section>

      {/* 11. Final Particle Convergence CTA */}
      <FinalConvergenceCTA />
    </>
  );
}
