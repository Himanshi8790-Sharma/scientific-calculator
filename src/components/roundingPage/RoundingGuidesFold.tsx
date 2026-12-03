import React from "react";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import type { Page } from "../../types";

interface RoundingGuidesFoldProps {
  go: (p: Page) => void;
}

const guides = [
  {
    category: "SIG FIG BASICS",
    readTime: "4 MIN READ",
    title: "Significant Figures Rules",
    description:
      "Learn the five foundational rules for counting non-zero digits, captive zeros, and trailing decimals.",
    target: "rules" as Page,
  },
  {
    category: "WORKED PRACTICE",
    readTime: "5 MIN READ",
    title: "Worked Sig Fig Examples",
    description:
      "Walk through counting, rounding, arithmetic operations, and real laboratory measurements.",
    target: "examples" as Page,
  },
  {
    category: "EXPONENTS & SCALE",
    readTime: "5 MIN READ",
    title: "Making Sense of Scientific Notation",
    description:
      "Explore how very large and very small numbers are expressed clearly using powers of 10.",
    target: "scientific-notation" as Page,
  },
];

export function RoundingGuidesFold({ go }: RoundingGuidesFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4eff9] px-3 py-1 text-xs font-semibold text-[#174f84]">
              <BookOpen size={13} />
              LEARN &amp; EXPLORE
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              Related Guides &amp; Articles
            </h2>
          </div>

          <button
            type="button"
            onClick={() => go("blog")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dce5ed] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#174f84] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
          >
            <span>View all articles</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.title}
              onClick={() => go(guide.target)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  go(guide.target);
                }
              }}
              className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-[#2f75bd]">
                  <span>{guide.category}</span>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1 text-[#8190a0]">
                    <Clock3 size={11} />
                    {guide.readTime}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#0a2b4b] transition-colors group-hover:text-[#174f84]">
                  {guide.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {guide.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-[#8190a0]">SigFigLab Guides</span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2472ae]">
                  Read guide
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
