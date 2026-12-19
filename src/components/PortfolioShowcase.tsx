"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/config/portfolio";

export function PortfolioShowcase() {
  const [selected, setSelected] = useState<PortfolioCategory>("All Projects");
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects =
    selected === "All Projects"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selected);

  return (
    <div className="space-y-10">
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 border-b border-neutral-200 pb-4"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={`relative rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                isActive
                  ? "text-white"
                  : "bg-[#F7F8FA] text-[#626262] hover:text-[#151515]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : "work-filter-pill"}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-[#E30613]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Project Grid */}
      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {visibleProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-2xs hover:border-[#E30613]/60 transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Concept UI Preview Banner */}
                <div className="bg-[#F7F8FA] border-b border-neutral-200 p-5">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] border border-[#E30613]/20 px-3 py-1 text-[11px] font-semibold text-[#E30613]">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      {project.category}
                    </span>
                    <span className="rounded-md bg-[#151515] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-white">
                      Concept Work / Demonstration
                    </span>
                  </div>

                  {/* Clean UI Screen Mockup SVG */}
                  <div className="rounded-lg border border-neutral-200 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="h-2 w-2 rounded-full bg-[#E30613]" />
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                      <span className="ml-2 h-2.5 w-32 rounded-full bg-neutral-100" />
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="col-span-2 space-y-2">
                        <div className="h-3 w-3/4 rounded bg-neutral-800" />
                        <div className="h-2 w-full rounded bg-neutral-200" />
                        <div className="h-2 w-5/6 rounded bg-neutral-200" />
                      </div>
                      <div className="rounded-md bg-[#FFF1F2] border border-[#E30613]/20 p-2 flex flex-col justify-center items-center">
                        <div className="h-3 w-8 rounded bg-[#E30613]" />
                        <div className="mt-1 h-1.5 w-10 rounded bg-neutral-300" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <h2 className="font-display text-xl font-bold text-[#151515]">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#626262] leading-relaxed">
                    {project.summary}
                  </p>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#151515]">
                      Objective
                    </h3>
                    <p className="mt-1 text-sm text-[#626262]">
                      {project.objective}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#151515]">
                      Key Capabilities
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#626262]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#E30613] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-neutral-100 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-neutral-200 bg-[#F7F8FA] px-2.5 py-1 text-[11px] font-semibold text-[#151515]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#626262]">
                  <span className="font-semibold text-[#151515]">Outcome:</span>{" "}
                  {project.outcome}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
