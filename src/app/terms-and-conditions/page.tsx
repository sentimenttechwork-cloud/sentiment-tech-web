import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Sentiment Tech corporate website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const { brand, contact } = COMPANY_CONFIG;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[
            { label: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#151515]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#737373]">
          Effective Date: 1 January 2024
        </p>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#626262]">
          <p>
            By accessing this website operated by {brand.legalName}, you agree
            to use its content and forms lawfully and in accordance with these
            Terms &amp; Conditions.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            1. Informational Purpose
          </h2>
          <p>
            Service descriptions, demonstration concepts, and career listings on
            this website are provided for general informational purposes and do
            not constitute a binding service agreement until a formal written
            contract is executed.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            2. Intellectual Property
          </h2>
          <p>
            All brand marks, text, and visual assets published on this site
            belong to {brand.legalName} unless otherwise stated and may not be
            reproduced without prior written permission.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            3. Contact
          </h2>
          <p>
            Questions regarding these terms may be directed to {contact.email}.
          </p>
        </div>
      </div>
    </section>
  );
}
