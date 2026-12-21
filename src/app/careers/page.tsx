import type { Metadata } from "next";
import { CareersSection } from "@/components/CareersSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers & Internships — Engineering, AI & Operations",
  description:
    "Build your career with Sentiment Tech. Explore engineering, AI & machine learning, cloud, UI/UX design, operations, and internship opportunities.",
  path: "/careers",
  keywords: [
    "software engineering careers",
    "web development internship",
    "Python AI internship",
    "IT operations careers",
  ],
});

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Careers", href: "/careers" }]} />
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
