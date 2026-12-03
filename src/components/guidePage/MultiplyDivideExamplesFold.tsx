import React from "react";
import { ArrowRight } from "lucide-react";
import type { Page } from "../../types";

interface MultiplyDivideExamplesFoldProps {
  go: (p: Page) => void;
}

export function MultiplyDivideExamplesFold({ go }: MultiplyDivideExamplesFoldProps) {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            Significant Digit Count
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Multiplication &amp; Division Examples
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Round the result to match the input value with the fewest significant figures.
          </p>
        </div>

        {/* Combined Card */}
        <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] shadow-2xs">
          {/* Multiplication Block */}
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
              Multiplication
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              2.5 × 3.42
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-[#e4ebf2] bg-white px-4 py-2.5 text-sm">
                <span className="text-[#607184]">Unrounded result</span>
                <span className="font-mono font-semibold text-[#102e50]">
                  8.55
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-[#effaf3] px-4 py-2.5 text-sm">
                <span className="font-medium text-[#166534]">Final answer</span>
                <span className="font-mono text-xl font-bold text-[#15803d]">
                  8.6
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#e4ebf2]" />

          {/* Division Block */}
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
              Division
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              12.0 ÷ 4.0
            </p>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-[#effaf3] px-4 py-2.5 text-sm">
              <span className="font-medium text-[#166534]">Final answer</span>
              <span className="font-mono text-xl font-bold text-[#15803d]">
                3.0
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#607184]">
              In multiplication and division, the final answer is rounded to
              match the input value with the fewest significant figures.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => go("home")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a]"
          >
            <span>Try the Significant Figures Calculator</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
