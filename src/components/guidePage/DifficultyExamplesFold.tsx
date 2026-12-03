import React from "react";
import { Layers } from "lucide-react";

const difficultyLevels = [
  {
    level: "Easy",
    badgeStyle: "border-emerald-200 bg-[#e2f9ea] text-[#15803d]",
    title: "Basic Examples",
    examples: "456, 0.0050, 12.30",
    focus: "Counting digits",
  },
  {
    level: "Medium",
    badgeStyle: "border-amber-200 bg-amber-50 text-amber-800",
    title: "Intermediate",
    examples: "45.678, 2.5 × 3.42",
    focus: "Rounding and calculations",
  },
  {
    level: "Advanced",
    badgeStyle: "border-rose-200 bg-rose-50 text-rose-700",
    title: "Complex Examples",
    examples: "Scientific notation and multi-step operations",
    focus: "Combined calculations",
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
            Progressive Practice
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Significant Figures Examples by Difficulty
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Start with fundamental digit counting and progress to multi-step scientific calculations.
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
