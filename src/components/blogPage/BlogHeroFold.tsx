// import React from "react";
// import { BookOpen, Search, X } from "lucide-react";

// interface BlogHeroFoldProps {
//   categories: string[];
//   activeCategory: string;
//   onCategoryChange: (category: string) => void;
//   searchQuery: string;
//   onSearchChange: (query: string) => void;
//   totalCount: number;
// }

// export function BlogHeroFold({
//   categories,
//   activeCategory,
//   onCategoryChange,
//   searchQuery,
//   onSearchChange,
//   totalCount,
// }: BlogHeroFoldProps) {
//   return (
//     <section className="relative overflow-hidden border-b border-[#dce5ed] bg-gradient-to-b from-[#eff5fb] via-[#f6fafe] to-white pt-12 pb-10 sm:pt-16 sm:pb-12">
//       {/* Subtle decorative radial highlights */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-[#2f75bd]/8 blur-3xl"
//       />

//       <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-3xl text-center">
//           <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d1dfec] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#185891] shadow-xs">
//             <BookOpen className="h-3.5 w-3.5 text-[#2f75bd]" />
//             <span>PRECISION JOURNAL &amp; STUDY GUIDES</span>
//           </div>

//           <h1 className="text-3xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
//             Significant Figures Blog &amp; Practical Guides
//           </h1>

//           <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#425a70] sm:text-[1.0625rem]">
//             Clear, step-by-step articles on counting significant figures, rounding conventions,
//             scientific notation, and arithmetic accuracy for labs, exams, and everyday science.
//           </p>

//           {/* Search input */}
//           <div className="mx-auto mt-7 max-w-xl">
//             <div className="relative flex items-center">
//               <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#5e768d]" />
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => onSearchChange(e.target.value)}
//                 placeholder="Search articles by topic, rule, or keyword..."
//                 aria-label="Search blog articles"
//                 className="w-full rounded-xl border border-[#cfdbe6] bg-white py-3 pr-10 pl-11 text-sm text-[#102e50] shadow-xs transition-colors duration-200 placeholder:text-[#7c92a6] focus:border-[#2f75bd] focus:outline-none focus:ring-2 focus:ring-[#2f75bd]/20"
//               />
//               {searchQuery && (
//                 <button
//                   type="button"
//                   onClick={() => onSearchChange("")}
//                   aria-label="Clear search"
//                   className="absolute right-3 rounded-md p-1 text-[#5e768d] transition-colors hover:bg-[#eff5fb] hover:text-[#0a2b4b]"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Category Filter Bar */}
//         <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e4edf5] pt-6 sm:flex-row">
//           <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
//             {categories.map((cat) => {
//               const isActive = activeCategory === cat;
//               return (
//                 <button
//                   key={cat}
//                   type="button"
//                   onClick={() => onCategoryChange(cat)}
//                   className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-[0.8125rem] ${
//                     isActive
//                       ? "bg-[#174f84] text-white shadow-sm"
//                       : "border border-[#d8e3ee] bg-white text-[#35516c] hover:border-[#2f75bd] hover:bg-[#f4f8fc] hover:text-[#0a2b4b]"
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               );
//             })}
//           </div>

//           <span className="shrink-0 text-xs font-medium text-[#5e768d]">
//             Showing <strong className="font-semibold text-[#102e50]">{totalCount}</strong>{" "}
//             {totalCount === 1 ? "article" : "articles"}
//           </span>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import {
  BookOpen,
  Search,
  X,
  Home,
  ChevronRight,
} from "lucide-react";

interface BlogHeroFoldProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  onHomeClick: () => void;
}

export function BlogHeroFold({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
  onHomeClick,
}: BlogHeroFoldProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#dce5ed] bg-gradient-to-b from-[#e8f2ff] via-[#f2f7fd] to-white pt-10 pb-12 sm:pt-12 sm:pb-14">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[750px] -translate-x-1/2 rounded-full bg-[#2f75bd]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-16 h-2 w-2 rounded-full bg-[#2f75bd]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-28 h-3 w-3 rounded-full bg-[#2f75bd]/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-[22%] h-2 w-2 rounded-full border border-[#2f75bd]/25"
      />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-3xl text-center">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center justify-center gap-2 text-sm"
          >
            <button
              type="button"
              onClick={onHomeClick}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#1685ad] transition-colors hover:text-[#0a2b4b]"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </button>

            <ChevronRight className="h-3.5 w-3.5 text-[#8ca2b7]" />

            <span className="font-semibold text-[#425a70]">
              Blog
            </span>
          </nav>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            Significant Figures Blog &amp; Practical Guides
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#50677d] sm:text-base">
            Explore practical guides, clear explanations, and step-by-step
            examples to master significant figures, rounding, scientific
            notation, and numerical precision.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-8 max-w-[750px]">
            <div className="flex items-center gap-3 rounded-full border border-[#d4e1ed] bg-white p-1.5 shadow-[0_5px_20px_rgba(16,46,80,0.07)] transition-all duration-300 focus-within:border-[#2f75bd] focus-within:shadow-[0_5px_24px_rgba(47,117,189,0.13)]">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#087eae] text-white shadow-sm">
                <Search className="h-5 w-5" />
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search guides by title, topic, or keyword..."
                aria-label="Search blog articles"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm font-medium text-[#102e50] outline-none placeholder:text-[#91a0b1] sm:text-base"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="shrink-0 rounded-full p-2 text-[#647c92] transition-colors hover:bg-[#eff5fb] hover:text-[#0a2b4b]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <span className="mr-1 shrink-0 rounded-full bg-[#e8f5fc] px-3 py-1.5 text-[11px] font-bold text-[#087eae] sm:text-xs">
                {totalCount} {totalCount === 1 ? "Guide" : "Guides"}
              </span>
            </div>
          </div>

          {/* Browse By Topic */}
          <div className="mt-7">

            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-extrabold tracking-[0.08em] text-[#24749a]">
              <BookOpen className="h-3.5 w-3.5" />
              BROWSE BY TOPIC
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">

              {categories.map((cat) => {
                const isActive = activeCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:px-5 sm:text-sm ${
                      isActive
                        ? "border-[#1475c5] bg-gradient-to-r from-[#087fbd] to-[#2865d9] text-white shadow-[0_5px_14px_rgba(31,111,196,0.22)]"
                        : "border-[#d5dfe9] bg-white/90 text-[#263b53] shadow-sm hover:-translate-y-0.5 hover:border-[#7eafd7] hover:bg-white hover:text-[#174f84]"
                    }`}
                  >
                    <span>{cat === "All" ? "✦" : "•"}</span>

                    <span>{cat}</span>

                    <span
                      className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#edf2f7] text-[#53677b]"
                      }`}
                    >
                      {cat === "All"
                        ? totalCount
                        : categories.includes(cat)
                          ? undefined
                          : 0}
                    </span>
                  </button>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}