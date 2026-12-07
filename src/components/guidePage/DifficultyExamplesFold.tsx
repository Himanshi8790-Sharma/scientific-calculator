import React from "react";
import { Layers } from "lucide-react";

const difficultyLevels = [
  {
    level: "Easy",
    badgeStyle: "border-emerald-200 bg-[#e2f9ea] text-[#15803d]",
    title: "Counting digits",
    examples: "812 → 3 · 0.0060 → 2 · 15.40 → 4",
    focus: "Counting digits",
  },
  {
    level: "Medium",
    badgeStyle: "border-amber-200 bg-amber-50 text-amber-800",
    title: "Rounding and basic calculations",
    examples: "Round 63.489 to 3 sig figs → 63.5 · 3.2 × 1.45 = 4.64 → 4.6",
    focus: "Rounding and basic calculations",
  },
  {
    level: "Advanced",
    badgeStyle: "border-rose-200 bg-rose-50 text-rose-700",
    title: "Scientific notation and multi-step",
    examples: "(2.5 × 10⁴) × (3.2 × 10⁻²) → 8.0 × 10² · (12.5 + 3.75) × 2.4 → 39",
    focus: "Scientific notation and multi-step",
  },
];

export function DifficultyExamplesFold() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Layers size={13} />
            Significant Figures Examples with Answers (by Difficulty)
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Significant Figures Examples by Difficulty
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Attempt each problem once, before checking the answer.
          </p>
        </div>

        {/* 3 Column Grid */}
        <div className="grid gap-5 md:grid-cols-3">
          {difficultyLevels.map((item) => (
            <div
              key={item.level}
              className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
            >
              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${item.badgeStyle}`}
                >
                  {item.level}
                </span>

                <h3 className="mt-4 text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-2 font-mono text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {item.examples}
                </p>
              </div>

              <div className="mt-5 border-t border-[#e4ebf2] pt-3">
                <p className="text-xs sm:text-sm font-semibold text-[#174f84]">
                  {item.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
