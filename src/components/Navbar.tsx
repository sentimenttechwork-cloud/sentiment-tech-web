"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { SERVICES_DATA } from "@/config/services";
import { INDUSTRIES_DATA } from "@/config/industries";
import { BrandLogo } from "@/components/BrandLogo";
import { ServiceIcon } from "@/components/ServiceIcon";
import { MagneticButton } from "@/components/MagneticButton";

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerTop, setDrawerTop] = useState(80);
  const [activeDropdown, setActiveDropdown] = useState<
    "services" | "industries" | null
  >(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setDrawerTop(headerRef.current.getBoundingClientRect().bottom);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [bannerVisible, mobileMenuOpen, scrolled]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {/* Dismissible Announcement Banner */}
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            animate={
              shouldReduceMotion ? undefined : { height: "auto", opacity: 1 }
            }
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-[#151515] text-white overflow-hidden border-b border-neutral-800"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2 mx-auto sm:mx-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E30613]" />
                <span className="text-neutral-200">
                  Sentiment Tech — Custom Software, AI Automation &amp; Cloud
                  Solutions
                </span>
                <Link
                  href="/contact"
                  className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#FF3545] hover:underline ml-1"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement"
                className="text-neutral-400 hover:text-white transition-colors p-0.5 shrink-0"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Glass Navigation */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-xs"
            : "bg-white/90 backdrop-blur-sm border-b border-neutral-100"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            <BrandLogo variant="dark" />

            {/* Desktop Navigation with Rounded Pill Hover Backgrounds */}
            <nav
              aria-label="Primary Navigation"
              className="hidden xl:flex items-center gap-0.5"
            >
              {COMPANY_CONFIG.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  const isOpen = activeDropdown === item.hasDropdown;
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() =>
                        setActiveDropdown(item.hasDropdown ?? null)
                      }
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        aria-expanded={isOpen}
                        className={`relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors duration-200 ${
                          isActive
                            ? "text-[#E30613] bg-[#FFF1F2]"
                            : "text-[#626262] hover:text-[#151515] hover:bg-[#F7F8FA]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#E30613]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </Link>

                      {/* Progressive Mega Menu */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={
                              shouldReduceMotion
                                ? undefined
                                : { opacity: 0, y: 10, scale: 0.99 }
                            }
                            animate={
                              shouldReduceMotion
                                ? undefined
                                : { opacity: 1, y: 0, scale: 1 }
                            }
                            exit={
                              shouldReduceMotion
                                ? undefined
                                : { opacity: 0, y: 6, scale: 0.99 }
                            }
                            transition={{ duration: 0.22 }}
                            className={`absolute top-full pt-3 ${
                              item.hasDropdown === "services"
                                ? "-left-36 w-[740px]"
                                : "-left-28 w-[640px]"
                            }`}
                          >
                            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
                              {item.hasDropdown === "services" ? (
                                <>
                                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                                    <div>
                                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E30613]">
                                        Services
                                      </p>
                                      <p className="text-sm font-semibold text-[#151515]">
                                        End-to-End Technology &amp; Operations
                                      </p>
                                    </div>
                                    <Link
                                      href="/services"
                                      className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] px-3 py-1 text-xs font-semibold text-[#E30613] hover:bg-[#E30613] hover:text-white transition-colors"
                                    >
                                      <span>All 9 Services</span>
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2">
                                    {SERVICES_DATA.map((service) => (
                                      <Link
                                        key={service.slug}
                                        href={`/services/${service.slug}`}
                                        className="group flex items-start gap-2.5 rounded-xl p-2.5 hover:bg-[#FFF1F2] transition-colors"
                                      >
                                        <div className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#E30613] group-hover:bg-[#E30613] group-hover:text-white transition-colors">
                                          <ServiceIcon
                                            name={service.iconName}
                                            className="h-3.5 w-3.5"
                                          />
                                        </div>
                                        <div>
                                          <p className="text-xs font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors leading-snug">
                                            {service.title}
                                          </p>
                                          <p className="mt-0.5 text-[11px] text-[#626262] line-clamp-1">
                                            {service.subServices[0]}
                                          </p>
                                        </div>
                                      </Link>
                                    ))}
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                                    <div>
                                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E30613]">
                                        Industries
                                      </p>
                                      <p className="text-sm font-semibold text-[#151515]">
                                        Domain-Tailored Digital Solutions
                                      </p>
                                    </div>
                                    <Link
                                      href="/industries"
                                      className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] px-3 py-1 text-xs font-semibold text-[#E30613] hover:bg-[#E30613] hover:text-white transition-colors"
                                    >
                                      <span>Explore Industries</span>
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                    {INDUSTRIES_DATA.map((ind) => (
                                      <Link
                                        key={ind.id}
                                        href={`/industries#${ind.id}`}
                                        className="group flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#FFF1F2] transition-colors"
                                      >
                                        <div>
                                          <p className="text-xs font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors">
                                            {ind.name}
                                          </p>
                                          <p className="text-[11px] text-[#626262] line-clamp-1">
                                            {ind.summary}
                                          </p>
                                        </div>
                                        <ArrowRight
                                          className="h-3.5 w-3.5 text-neutral-400 group-hover:text-[#E30613] group-hover:translate-x-0.5 transition-all shrink-0"
                                          aria-hidden="true"
                                        />
                                      </Link>
                                    ))}
                                  </div>
                                </>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative whitespace-nowrap px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? "text-[#E30613] bg-[#FFF1F2]"
                        : "text-[#626262] hover:text-[#151515] hover:bg-[#F7F8FA]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Rounded Pill CTA Button */}
            <div className="hidden xl:flex items-center shrink-0">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#A8000C] active:scale-[0.98]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="relative z-[60] inline-flex xl:hidden items-center justify-center rounded-full border border-neutral-200 bg-white p-2 text-[#151515] hover:bg-[#F7F8FA] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Slide-In Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: "100%" }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ top: drawerTop }}
            className="xl:hidden fixed inset-x-0 bottom-0 z-50 bg-[#111111] text-white flex flex-col justify-between p-6 overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="space-y-1.5 pt-2">
              {COMPANY_CONFIG.navigation.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={
                      shouldReduceMotion ? undefined : { opacity: 0, x: 16 }
                    }
                    animate={
                      shouldReduceMotion ? undefined : { opacity: 1, x: 0 }
                    }
                    transition={{ duration: 0.24, delay: idx * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 text-base font-display font-semibold rounded-xl border transition-colors ${
                        isActive
                          ? "border-[#E30613] bg-[#E30613]/15 text-white"
                          : "border-neutral-800 text-neutral-200 hover:border-neutral-600"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#E30613]"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="pt-8 mt-6 border-t border-neutral-800 space-y-4">
              <div className="text-xs text-neutral-400 space-y-1">
                <p className="font-semibold text-white">
                  {COMPANY_CONFIG.brand.displayName}
                </p>
                <p>{COMPANY_CONFIG.contact.email}</p>
                <p>
                  {COMPANY_CONFIG.contact.addressLine1},{" "}
                  {COMPANY_CONFIG.contact.addressLine2}
                </p>
              </div>
              <Link
                href="/contact"
                className="block w-full text-center rounded-full bg-[#E30613] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A8000C]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
