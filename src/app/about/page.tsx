import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Users, HeartHandshake } from "lucide-react";
import { ABOUT_DATA } from "@/config/about";
import { RevealSection } from "@/components/RevealSection";
import { AboutVisualReveal } from "@/components/AboutVisualReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sentiment Tech — who we are, our mission, vision, core values, working approach, and company culture.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Who We Are */}
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              About Us • Who We Are
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] leading-[1.12]">
              Practical Software Engineering &amp; Operational Clarity
            </h1>
            {ABOUT_DATA.whoWeAre.paragraphs.map((p) => (
              <p
                key={p}
                className="text-base sm:text-lg leading-relaxed text-[#626262]"
              >
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6">
            <AboutVisualReveal />
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="bg-white py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-2xs">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#E30613]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#151515]">
              {ABOUT_DATA.mission.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#626262]">
              {ABOUT_DATA.mission.statement}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#151515] text-white p-8 shadow-2xs">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E30613] text-white">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold">
              {ABOUT_DATA.vision.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-300">
              {ABOUT_DATA.vision.statement}
            </p>
          </div>
        </RevealSection>
      </section>

      {/* 3. Our Core Values */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              Our Core Values
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#151515]">
              The Principles Behind Our Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_DATA.coreValues.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <h3 className="font-display text-lg font-bold text-[#151515]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#626262]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 4. Our Story, Working Approach & Company Culture */}
      <section className="bg-white py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-8">
              <h2 className="font-display text-2xl font-bold text-[#151515]">
                {ABOUT_DATA.ourStory.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#626262]">
                {ABOUT_DATA.ourStory.content}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-8">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="h-5 w-5 text-[#E30613]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#151515]">
                  {ABOUT_DATA.companyCulture.heading}
                </h2>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#626262]">
                {ABOUT_DATA.companyCulture.description}
              </p>
              <ul className="mt-4 space-y-2">
                {ABOUT_DATA.companyCulture.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-2 text-sm font-medium text-[#151515]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E30613]" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Working Approach */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151515] mb-6">
              Our Working Approach
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_DATA.workingApproach.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-neutral-200 bg-white p-6"
                >
                  <span className="font-display text-sm font-bold text-[#E30613]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#151515]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#626262] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 5. Leadership Team & Life at Sentiment Tech */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Leadership Team</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#151515]">
              Leadership &amp; Accountability
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_DATA.leadershipTeam.map((leader, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-neutral-200 bg-white p-6"
                >
                  <div className="h-12 w-12 rounded-xl bg-[#151515] text-white flex items-center justify-center font-display font-bold text-sm">
                    ST
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#151515]">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E30613] mt-0.5">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm text-[#626262] leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-8">
            <h2 className="font-display text-2xl font-bold text-[#151515]">
              {ABOUT_DATA.lifeAtCompany.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#626262] leading-relaxed max-w-3xl">
              {ABOUT_DATA.lifeAtCompany.description}
            </p>
          </div>
        </RevealSection>
      </section>

      {/* 6. Business Enquiries */}
      <section className="bg-[#E30613] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-display text-3xl font-bold">Business Enquiries</h2>
          <p className="text-base text-white/90">
            Interested in partnering with Sentiment Tech for software
            engineering or business operations solutions?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#E30613] hover:bg-[#151515] hover:text-white transition-colors"
          >
            <span>Connect With Our Team</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
