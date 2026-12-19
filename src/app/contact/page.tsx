import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone, Linkedin, Instagram } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Sentiment Tech in Bharuch, Gujarat. Submit a project enquiry or reach our official business email.",
};

export default function ContactPage() {
  const { brand, contact } = COMPANY_CONFIG;

  return (
    <>
      <section className="bg-[#F7F8FA] border-b border-neutral-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Contact Us
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#151515] max-w-3xl leading-[1.12]">
            Let&apos;s Discuss Your Next Project
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#626262] max-w-3xl leading-relaxed">
            Have a business requirement, technology question or partnership
            enquiry? Connect with our team.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Verified Company Information (No Google Maps as requested) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#151515]">
                  Company Information
                </h2>
                <p className="mt-1 text-xs text-[#626262]">
                  Official contact details for {brand.displayName}.
                </p>
              </div>

              <div className="space-y-5 text-sm text-[#626262]">
                <div className="flex items-start gap-3">
                  <Building2
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#151515]">
                      Registered Company Name
                    </p>
                    <p className="mt-0.5">{brand.legalName}</p>
                    <p className="mt-0.5 text-xs text-[#737373]">
                      {contact.registrationNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#151515]">Office Address</p>
                    <p className="mt-0.5">{contact.addressLine1}</p>
                    <p>{contact.addressLine2}</p>
                    <p>{contact.country}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#151515]">Official Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-0.5 block hover:text-[#E30613] transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#151515]">
                      Business Contact Number
                    </p>
                    <p className="mt-0.5">{contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="h-5 w-5 text-[#E30613] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#151515]">Working Hours</p>
                    <p className="mt-0.5">{contact.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#151515]">
                  Social Channels
                </p>
                <div className="flex flex-col gap-2 text-xs text-[#626262]">
                  <div className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-[#E30613]" aria-hidden="true" />
                    <span>{contact.socials.linkedin}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-[#E30613]" aria-hidden="true" />
                    <span>{contact.socials.instagram}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
