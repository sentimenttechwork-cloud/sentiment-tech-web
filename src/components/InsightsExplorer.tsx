"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Clock, ArrowUpRight } from "lucide-react";
import { INSIGHT_CATEGORIES, INSIGHTS_DATA } from "@/config/insights";

export function InsightsExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredArticles = INSIGHTS_DATA.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search + Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-neutral-200 pb-6">
        <div className="flex flex-wrap gap-2">
          {INSIGHT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-[#E30613] text-white"
                  : "bg-[#F7F8FA] text-[#626262] hover:text-[#151515]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search insights articles"
            className="w-full rounded-lg border border-neutral-300 bg-white pl-10 pr-4 py-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
          />
        </div>
      </div>

      {/* Editorial Grid */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-10 text-center">
          <p className="text-sm text-[#626262]">
            No articles matched your filter. Try clearing the search or choosing
            another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-7 shadow-2xs transition-all duration-250 hover:-translate-y-1 hover:border-[#E30613] hover:shadow-md"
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

                <h2 className="mt-5 font-display text-xl font-bold text-[#151515] group-hover:text-[#E30613] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#626262]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors">
                <span>Read Article</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
