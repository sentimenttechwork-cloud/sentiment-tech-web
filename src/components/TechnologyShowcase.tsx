"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { TECHNOLOGIES_DATA } from "@/config/technologies";

export function TechnologyShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  const categories = ["All", ...TECHNOLOGIES_DATA.map((c) => c.category)];

  const visible =
    selectedCategory === "All"
      ? TECHNOLOGIES_DATA
      : TECHNOLOGIES_DATA.filter((c) => c.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter technology categories"
        className="flex flex-wrap gap-2 border-b border-neutral-200 pb-4"
      >
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={`relative rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                isSelected
                  ? "text-white"
                  : "bg-[#F7F8FA] text-[#626262] hover:text-[#151515]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : "tech-tab-pill"}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-[#E30613]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Organized Category Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visible.map((group) => (
            <section
              key={group.category}
              className="rounded-xl border border-neutral-200 bg-white p-7 shadow-2xs hover:border-[#E30613]/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#151515]">
                  {group.category}
                </h2>
                <span className="rounded-full bg-[#FFF1F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#E30613]">
                  {group.technologies.length} tools
                </span>
              </div>
              <p className="mt-2 text-sm text-[#626262] leading-relaxed">
                {group.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2 border-t border-neutral-100 pt-4">
                {group.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="group rounded-lg border border-neutral-100 bg-[#F7F8FA] px-3.5 py-2.5 transition-all duration-200 hover:border-[#E30613]/40 hover:bg-[#FFF1F2]"
                  >
                    <p className="text-sm font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors">
                      {tech.name}
                    </p>
                    <p className="text-xs text-[#626262] mt-0.5">
                      {tech.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
