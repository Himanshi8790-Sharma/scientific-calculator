import React from "react";
import type { Page } from "../../types";

interface RulesHeroSectionProps {
  go: (p: Page) => void;
}

export function RulesHeroSection({ go }: RulesHeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-[#eef5fb] px-4 py-6 sm:px-6 sm:py-7 lg:py-8">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">

        {/* Label */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-3 py-1 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#2f75bd]" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2472ae]">
            Sig Fig Learning Guide
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-2xl font-bold leading-tight tracking-tight text-[#102e50] sm:text-3xl lg:text-[36px]">
          Significant Figures Rules: Complete Guide With Examples
        </h1>

        {/* Description */}
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#607184] sm:text-base">
          Understand the essential rules of significant figures, learn
          rounding methods, and solve calculations with simple examples.
        </p>

        {/* Quick Example Card */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-[0_8px_25px_rgba(16,46,80,0.06)]">

          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-[#e8eef4] px-4 py-3 sm:px-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2472ae]">
                Quick Example
              </p>
              <p className="mt-0.5 text-[11px] text-[#607184]">
                Understanding significant figures
              </p>
            </div>

            <span className="rounded-lg bg-[#f0f6fc] px-2.5 py-1 text-[11px] font-semibold text-[#174f84]">
              Example 01
            </span>
          </div>

          {/* Example Content */}
          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:items-center sm:px-5 sm:py-4">

            {/* Number */}
            <div>
              <p className="text-xs font-medium text-[#607184]">
                Given Number
              </p>

              <p className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-[#102e50] sm:text-3xl">
                0.004560
              </p>

              <p className="mt-1 text-[11px] leading-5 text-[#607184]">
                Leading zeros are not significant.
              </p>
            </div>

            {/* Result */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3">

              <div>
                <p className="text-[11px] font-semibold text-emerald-700">
                  Correct Result
                </p>

                <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl font-bold text-emerald-600 sm:text-3xl">
                    4
                  </span>

                  <span className="text-xs font-medium text-emerald-800">
                    Significant Figures
                  </span>
                </div>
              </div>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base font-bold text-emerald-600">
                ✓
              </div>
            </div>
          </div>

          {/* Bottom Information */}
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-[#e8eef4] bg-[#f8fbfe] px-4 py-2.5 sm:px-5">
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#607184]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2f75bd]" />
              4 significant digits
            </span>

            <span className="flex items-center gap-2 text-[11px] font-medium text-[#607184]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2f75bd]" />
              Trailing zero is significant
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">

          <button
            onClick={() =>
              document.getElementById("rules-grid")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#174f84] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#174f84]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102e50] hover:shadow-lg"
          >
            Explore All Rules
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>

          <button
              onClick={() => go("home")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#174f84]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#174f84] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#174f84] hover:bg-[#f0f6fc] hover:shadow-md"
          >
            Try Calculator
            <span>↗</span>
          </button>

        </div>

      </div>
    </section>
  );
}