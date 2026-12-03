import React from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import type { Page } from "../../types";

interface RoundingExamplesFoldProps {
  go: (p: Page) => void;
}

const roundingExamples = [
  {
    title: "Example 1: Round 45.678 to 3 significant figures",
    original: "45.678",
    rounded: "45.7",
    note: "The fourth significant digit is 7, so the third digit rounds up.",
  },
  {
    title: "Example 2: Round 0.006789 to 2 significant figures",
    original: "0.006789",
    rounded: "0.0068",
    note: "Ignore leading zeros; the third significant digit is 8, so 7 rounds up to 8.",
  },
  {
    title: "Example 3: Round 12345 to 3 significant figures",
    original: "12345",
    rounded: "1.23 × 10⁴",
    note: "Scientific notation makes the precision unambiguous.",
  },
];

export function RoundingExamplesFold({ go }: RoundingExamplesFoldProps) {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <RefreshCw size={13} />
            Rounding Practice
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Rounding Significant Figures Examples
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            See how the decision digit determines whether to round up or keep the last kept digit unchanged.
          </p>
        </div>

        {/* Stacked Examples Card */}
        <div className="divide-y divide-[#e8eef4] rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] shadow-2xs overflow-hidden">
          {roundingExamples.map((item) => (
            <div
              key={item.title}
              className="p-5 sm:p-6 transition hover:bg-white"
            >
              <p className="text-sm sm:text-base font-semibold text-[#102e50]">
                {item.title}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xl sm:text-2xl font-bold text-[#0a2b4b]">
                  {item.original}
                </span>

                <ArrowRight size={20} className="text-[#8da2b5] shrink-0" />

                <span className="rounded-xl border border-emerald-200 bg-[#e2f9ea] px-4 py-1.5 font-mono text-xl sm:text-2xl font-bold text-[#15803d]">
                  {item.rounded}
                </span>
              </div>

              {item.note && (
                <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
       
        <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => go("significant-figures-rounding")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5"
                  >
                    <span>Explore Significant Figures Rounding</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
      </div>
    </section>
  );
}
