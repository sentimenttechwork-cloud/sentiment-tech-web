"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Layers } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/config/portfolio";

export function UseCaseCarousel() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const items = PORTFOLIO_PROJECTS.slice(0, 5);
  const current = items[index];

  function prev() {
    setIndex((i) => (i - 1 + items.length) % items.length);
  }

  function next() {
    setIndex((i) => (i + 1) % items.length);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Selected Concepts &amp; Use Cases
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-bold tracking-tight text-[#151515] leading-[1.12]">
            Explore How Our Architecture Solves Real Workflows
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous concept case study"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next concept case study"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Large Visual Demonstration Area */}
      <div className="rounded-3xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-10 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: 24 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] border border-[#E30613]/20 px-3 py-1 text-xs font-semibold text-[#E30613]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {current.category}
                </span>
                <span className="rounded-full bg-[#151515] px-3 py-1 text-[11px] font-semibold text-white">
                  Concept Demonstration
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#151515]">
                {current.title}
              </h3>

              <p className="text-base text-[#626262] leading-relaxed">
                {current.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {current.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-[#151515]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#151515] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E30613] transition-colors"
                >
                  <span>Explore All Concept Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E30613]">
                  Objective &amp; Features
                </p>
                <p className="text-sm text-[#151515] font-medium leading-relaxed">
                  {current.objective}
                </p>
                <div className="space-y-2 border-t border-neutral-100 pt-4">
                  {current.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#626262]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E30613] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicator Pills */}
      <div className="flex items-center justify-center gap-2">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`View ${item.title}`}
            className={`h-2 rounded-full transition-all duration-250 ${
              idx === index ? "w-8 bg-[#E30613]" : "w-2 bg-neutral-300 hover:bg-neutral-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
