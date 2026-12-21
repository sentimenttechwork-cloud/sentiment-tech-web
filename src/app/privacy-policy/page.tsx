import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how Sentiment Tech handles project inquiry and career application data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const { brand, contact } = COMPANY_CONFIG;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
        />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#151515]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#737373]">
          Effective Date: 1 January 2024
        </p>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#626262]">
          <p>
            {brand.legalName} respects your privacy and handles personal
            information submitted through this website—such as project enquiries
            and career applications—solely for legitimate business communication
            and recruitment evaluation.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            1. Information We Collect
          </h2>
          <p>
            When you submit a contact form or career application, we collect the
            information you voluntarily provide, including your name, email
            address, phone number, organization name, project details, and any
            uploaded document or resume.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            2. How We Use Information
          </h2>
          <p>
            Submitted information is used only to respond to your enquiry,
            evaluate candidacy for roles or internships, and maintain accurate
            operational records. We do not sell personal data to third parties.
          </p>
          <h2 className="font-display text-xl font-bold text-[#151515]">
            3. Contact for Privacy Requests
          </h2>
          <p>
            For questions regarding your data or to request deletion, please
            contact us at {contact.email}.
          </p>
        </div>
      </div>
    </section>
  );
}
