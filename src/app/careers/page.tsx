import type { Metadata } from "next";
import { CareersSection } from "@/components/CareersSection";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career with Sentiment Tech. Explore engineering, design, operations, and internship opportunities.",
};

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Careers
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Build Your Career With Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            Explore opportunities to work on meaningful technology projects,
            develop professional skills and grow in a learning-focused
            environment.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CareersSection />
        </div>
      </section>
    </>
  );
}
