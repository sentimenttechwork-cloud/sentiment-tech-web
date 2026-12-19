"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Cloud } from "lucide-react";

const SHOWCASE_ITEMS = [
  {
    eyebrow: "01 • Custom Software & Web",
    title: "Modular Business Applications Built for Daily Execution",
    description:
      "Replace fragmented spreadsheets with role-based ERP, CRM, inventory, and client portals engineered around your exact operational rules.",
    highlights: [
      "Role-based permissions & audit trails",
      "REST & webhook integrations with existing tools",
      "Fast Next.js, TypeScript & PostgreSQL core",
    ],
    href: "/services/custom-software-development",
    cta: "Explore Software Engineering",
    icon: Code2,
    mockupTitle: "Operations Control Portal",
    mockupTag: "Web Platform",
  },
  {
    eyebrow: "02 • AI & Process Automation",
    title: "Intelligent Document & Workflow Automation",
    description:
      "Automate repetitive data extraction, OCR triage, and multi-step approval workflows while keeping human oversight on critical decisions.",
    highlights: [
      "OCR & structured PDF/DOCX extraction",
      "Confidence-based human review queues",
      "Scheduled sync & notification pipelines",
    ],
    href: "/services/artificial-intelligence-machine-learning",
    cta: "Explore AI & Automation",
    icon: Cpu,
    mockupTitle: "Document Pipeline Engine",
    mockupTag: "AI Workflow",
  },
  {
    eyebrow: "03 • Cloud & DevOps",
    title: "Predictable Cloud Hosting & Automated CI/CD",
    description:
      "Deploy containerized workloads across AWS, Azure, and Google Cloud with automated testing gates, monitoring, and tested backup recovery.",
    highlights: [
      "Docker & Kubernetes orchestration",
      "GitHub Actions & Jenkins automated releases",
      "Centralized logging & backup retention",
    ],
    href: "/services/cloud-computing-devops",
    cta: "Explore Cloud & DevOps",
    icon: Cloud,
    mockupTitle: "Deployment & Health Monitor",
    mockupTag: "Cloud Ops",
  },
] as const;

function ShowcasePanel({
  item,
  reversed,
}: {
  item: (typeof SHOWCASE_ITEMS)[number];
  reversed: boolean;
}) {
  const [spot, setSpot] = useState({ x: 200, y: 150 });
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const Icon = item.icon;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 26 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Left-aligned info */}
      <div className="lg:col-span-5 space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1F2] border border-[#E30613]/15 px-3.5 py-1 text-xs font-semibold text-[#E30613]">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {item.eyebrow}
        </span>

        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#151515] leading-[1.18]">
          {item.title}
        </h3>

        <p className="text-base leading-relaxed text-[#626262]">
          {item.description}
        </p>

        <ul className="space-y-2.5 pt-1">
          {item.highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-2.5 text-sm font-medium text-[#151515]"
            >
              <CheckCircle2
                className="h-4 w-4 text-[#E30613] shrink-0"
                aria-hidden="true"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <Link
            href={item.href}
            className="group inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#151515] transition-all duration-200 hover:border-[#E30613] hover:bg-[#FFF1F2] hover:text-[#E30613]"
          >
            <span>{item.cta}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Rounded Demonstration Container with Soft Red Glow & Layered Mockup */}
      <div className="lg:col-span-7">
        <div
          onMouseMove={onMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-10 shadow-xs transition-all duration-300 hover:border-[#E30613]/40"
        >
          {/* Soft red ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 214, 217, 0.75) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(227, 6, 19, 0.08), transparent 72%)`,
            }}
          />

          {/* Layered Interface Preview */}
          <div className="relative z-10 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-md transition-transform duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E30613]" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                <span className="ml-2 text-xs font-semibold text-[#151515]">
                  {item.mockupTitle}
                </span>
              </div>
              <span className="rounded-full bg-[#FFF1F2] px-3 py-0.5 text-[11px] font-semibold text-[#E30613]">
                {item.mockupTag}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-3 rounded-xl border border-neutral-100 bg-[#F7F8FA] p-4">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-28 rounded-full bg-[#151515]" />
                  <div className="h-2 w-12 rounded-full bg-[#E30613]" />
                </div>
                <div className="space-y-2 pt-1">
                  <div className="h-2 w-full rounded-full bg-neutral-200" />
                  <div className="h-2 w-5/6 rounded-full bg-neutral-200" />
                  <div className="h-2 w-3/4 rounded-full bg-neutral-200" />
                </div>
                <div className="pt-2 flex gap-2">
                  <span className="h-6 w-20 rounded-full bg-[#E30613]/15" />
                  <span className="h-6 w-16 rounded-full bg-neutral-200" />
                </div>
              </div>

              <div className="rounded-xl border border-[#E30613]/15 bg-[#FFF1F2]/60 p-4 flex flex-col justify-between">
                <Icon className="h-6 w-6 text-[#E30613]" aria-hidden="true" />
                <div className="space-y-1.5 pt-4">
                  <div className="h-2 w-14 rounded-full bg-[#E30613]" />
                  <div className="h-2 w-full rounded-full bg-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductShowcase() {
  return (
    <div className="space-y-20">
      {SHOWCASE_ITEMS.map((item, idx) => (
        <ShowcasePanel key={item.eyebrow} item={item} reversed={idx === 1} />
      ))}
    </div>
  );
}
