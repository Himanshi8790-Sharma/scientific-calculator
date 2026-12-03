import React from "react";
import { ArrowRight } from "lucide-react";
import type { Page } from "../../types";

interface AboutHowItWorksFoldProps {
  go: (p: Page) => void;
}

export function AboutHowItWorksFold({ go }: AboutHowItWorksFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How Our Significant Figures Calculator Works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            A simple process helps users understand their numerical results.
          </p>
        </div>

        <div className="space-y-4">
          {/* Step 01 */}
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf5fc] text-xs font-bold text-[#174f84]">
                01
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#0a2b4b]">
                Enter Your Number
              </h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
              Type a number or supported expression into the calculator.
            </p>
            <div className="mt-3 rounded-xl border border-[#e4ebf2] bg-[#f8fbfe] px-4 py-2.5 font-mono text-sm sm:text-base font-bold text-[#102e50]">
              0.004560
            </div>
          </div>

          {/* Step 02 */}
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf5fc] text-xs font-bold text-[#174f84]">
                02
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#0a2b4b]">
                Apply the Relevant Rules
              </h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
              The tool examines the digits and number format according to its
              supported significant figure rules.
            </p>
          </div>

          {/* Step 03 */}
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf5fc] text-xs font-bold text-[#174f84]">
                03
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#0a2b4b]">
                Review the Result
              </h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
              View the calculated result and use the accompanying explanation to
              understand it.
            </p>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#c6f0d3] bg-[#effaf3] px-4 py-2.5">
              <span className="text-xs sm:text-sm font-semibold text-[#166534]">
                Significant Figures
              </span>
              <span className="font-mono text-xl font-bold text-[#15803d]">
                4
              </span>
            </div>
          </div>
        </div>

        {/* Full Width CTA */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => go("home")}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a]"
          >
            <span>Use Our Calculator</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
