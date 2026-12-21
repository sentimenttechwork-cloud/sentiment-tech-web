import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "Cookie Policy for the Sentiment Tech corporate website.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  const { brand, contact } = COMPANY_CONFIG;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[{ label: "Cookie Policy", href: "/cookie-policy" }]}
        />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#151515]">
          Cookie Policy
        </h1>
        <p className="text-sm text-[#737373]">
          Effective Date: 1 January 2024
        </p>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#626262]">
          <p>
            This Cookie Policy explains how {brand.legalName} uses essential
            browser storage and cookies when you visit our website.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            1. Essential Functionality
          </h2>
          <p>
            We use only strictly necessary technical mechanisms required for
            secure form submission, accessibility preferences, and responsive
            page navigation.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            2. Managing Browser Preferences
          </h2>
          <p>
            You can clear or block cookies at any time through your browser
            settings. For any questions, reach us at {contact.email}.
          </p>
        </div>
      </div>
    </section>
  );
}
