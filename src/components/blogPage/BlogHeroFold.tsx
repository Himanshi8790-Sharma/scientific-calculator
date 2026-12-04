import React from "react";
import { BookOpen, Search, X } from "lucide-react";

interface BlogHeroFoldProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export function BlogHeroFold({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
}: BlogHeroFoldProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#dce5ed] bg-gradient-to-b from-[#eff5fb] via-[#f6fafe] to-white pt-12 pb-10 sm:pt-16 sm:pb-12">
      {/* Subtle decorative radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-[#2f75bd]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d1dfec] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#185891] shadow-xs">
            <BookOpen className="h-3.5 w-3.5 text-[#2f75bd]" />
            <span>PRECISION JOURNAL &amp; STUDY GUIDES</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            Significant Figures Blog &amp; Practical Guides
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#425a70] sm:text-[1.0625rem]">
            Clear, step-by-step articles on counting significant figures, rounding conventions,
            scientific notation, and arithmetic accuracy for labs, exams, and everyday science.
          </p>

          {/* Search input */}
          <div className="mx-auto mt-7 max-w-xl">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#5e768d]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search articles by topic, rule, or keyword..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-[#cfdbe6] bg-white py-3 pr-10 pl-11 text-sm text-[#102e50] shadow-xs transition-colors duration-200 placeholder:text-[#7c92a6] focus:border-[#2f75bd] focus:outline-none focus:ring-2 focus:ring-[#2f75bd]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 rounded-md p-1 text-[#5e768d] transition-colors hover:bg-[#eff5fb] hover:text-[#0a2b4b]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e4edf5] pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-[0.8125rem] ${
                    isActive
                      ? "bg-[#174f84] text-white shadow-sm"
                      : "border border-[#d8e3ee] bg-white text-[#35516c] hover:border-[#2f75bd] hover:bg-[#f4f8fc] hover:text-[#0a2b4b]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="shrink-0 text-xs font-medium text-[#5e768d]">
            Showing <strong className="font-semibold text-[#102e50]">{totalCount}</strong>{" "}
            {totalCount === 1 ? "article" : "articles"}
          </span>
        </div>
      </div>
    </section>
  );
}
