import Link from "next/link";
import { Mail, MapPin, Phone, Clock, Linkedin, Instagram } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const { brand, contact } = COMPANY_CONFIG;

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ];

  const footerServices = [
    {
      label: "Software Development",
      href: "/services/custom-software-development",
    },
    { label: "Web Development", href: "/services/web-development" },
    {
      label: "Mobile Applications",
      href: "/services/mobile-application-development",
    },
    {
      label: "AI Solutions",
      href: "/services/artificial-intelligence-machine-learning",
    },
    { label: "Cloud Services", href: "/services/cloud-computing-devops" },
    {
      label: "IT Consulting",
      href: "/services/it-consulting-business-automation",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#111111] text-neutral-300 border-t border-neutral-800">
      {/* Animated subtle red gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full animate-footer-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(217, 4, 41, 0.22) 0%, rgba(17, 17, 17, 0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-neutral-400">
              Sentiment Tech delivers custom software development, intelligent
              automation, cloud engineering, and IT consulting for startups,
              SMEs, and enterprises.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <span
                title={contact.socials.linkedin}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-[#E30613] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                title={contact.socials.instagram}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-[#E30613] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-[#E30613] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h2>
            <ul className="space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-neutral-400 hover:text-[#E30613] transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Get in Touch
            </h2>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <Mail
                  className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {contact.addressLine1}, {contact.addressLine2},{" "}
                  {contact.country}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {brand.copyrightYear} {brand.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookie-policy"
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
            <Link
              href="/site-map"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
