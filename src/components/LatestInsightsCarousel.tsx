"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight, Clock } from "lucide-react";
import { INSIGHTS_DATA } from "@/config/insights";

export function LatestInsightsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const step = 360;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
            Latest Insights
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-bold tracking-tight text-[#151515] leading-[1.12]">
            Engineering &amp; Operations Perspectives
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            aria-label="Scroll articles left"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("next")}
            aria-label="Scroll articles right"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#151515] hover:border-[#E30613] hover:text-[#E30613] transition-colors"
          >
            <span>Explore Insights</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {INSIGHTS_DATA.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="group snap-start shrink-0 w-[300px] sm:w-[360px] rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col justify-between transition-all duration-250 hover:-translate-y-1 hover:border-[#E30613] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-[#FFF1F2] px-3 py-1 font-semibold text-[#E30613]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#626262]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readingTime}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[#151515] group-hover:text-[#E30613] transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="mt-2.5 text-sm text-[#626262] line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 inline-flex items-center gap-1 text-xs font-semibold text-[#151515] group-hover:text-[#E30613]">
              <span>Read Article</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
