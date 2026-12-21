import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { SERVICES_DATA } from "@/config/services";
import { COMPANY_CONFIG } from "@/config/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { RevealSection } from "@/components/RevealSection";
import { ApproachPipeline } from "@/components/ApproachPipeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return buildPageMetadata({
    title: `${service.title} Services`,
    description: service.introduction,
    path: `/services/${service.slug}`,
    keywords: [service.title, ...service.subServices, ...service.technologiesUsed],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.introduction,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: COMPANY_CONFIG.brand.displayName,
      url: SITE_URL,
    },
    serviceType: service.subServices,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const relatedServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      {/* 1. Service Introduction Header */}
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.title, href: `/services/${service.slug}` },
            ]}
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#626262] hover:text-[#E30613] transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="flex items-center gap-3.5">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E30613]/25 bg-[#FFF1F2] text-[#E30613]">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </div>
            <span className="font-display text-sm font-bold text-[#E30613]">
              Service {service.number}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-4xl leading-[1.12]">
            {service.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            {service.introduction}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {service.subServices.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#151515]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Business Challenges & Our Solutions */}
      <section className="bg-white py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#151515]">
                <AlertTriangle className="h-5 w-5 text-[#E30613]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold">
                  Business Challenges
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {service.businessChallenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#626262]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E30613] shrink-0" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E30613]/25 bg-[#FFF1F2]/50 p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#151515]">
                <Sparkles className="h-5 w-5 text-[#E30613]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold">
                  Our Solutions
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {service.ourSolutions.map((solution) => (
                  <li
                    key={solution}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#151515]"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 3. Key Features, Technologies Used & Business Benefits */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="rounded-xl border border-neutral-200 bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Key Features
            </h2>
            <ul className="mt-5 space-y-3">
              {service.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#626262]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Technologies Used
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-neutral-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#151515]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Business Benefits
            </h2>
            <ul className="mt-5 space-y-3">
              {service.businessBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-[#626262]"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E30613] shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>
      </section>

      {/* 4. Development Process */}
      <section className="bg-white py-16 sm:py-20 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              Delivery Lifecycle
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#151515]">
              Our Development Process
            </h2>
          </div>
          <ApproachPipeline steps={COMPANY_CONFIG.developmentProcess} />
        </div>
      </section>

      {/* 5. Frequently Asked Questions — Smooth Accordion */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20 border-b border-neutral-200">
        <RevealSection className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#151515] mb-8">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={service.faqs} />
        </RevealSection>
      </section>

      {/* 6. Related Services Internal Linking */}
      <section className="bg-white py-14 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#151515] mb-6">
            Related Technology Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 hover:border-[#E30613] hover:bg-white transition-colors"
              >
                <span className="text-xs font-bold text-[#E30613]">
                  {rel.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#151515] group-hover:text-[#E30613] transition-colors">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm text-[#626262]">
                  {rel.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Request a Consultation */}
      <section className="bg-[#E30613] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Request a Consultation for {service.title}
          </h2>
          <p className="text-base text-white/90 max-w-2xl mx-auto">
            Discuss your technical goals and operational workflows with the
            Sentiment Tech team.
          </p>
          <div className="pt-2">
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#E30613] transition-colors hover:bg-[#151515] hover:text-white"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
