import type { Metadata } from "next";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Sentiment Tech's demonstration digital solutions across Web Applications, Mobile Applications, AI Solutions, Enterprise Software, and UI/UX Design.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Our Work
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Explore Our Digital Solutions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            Below are architectural demonstration and concept projects showing
            how we structure enterprise software, AI workflows, and web/mobile
            applications. Each item is clearly marked as concept work.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioShowcase />
        </div>
      </section>
    </>
  );
}
