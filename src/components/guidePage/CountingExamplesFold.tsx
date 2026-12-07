import React from "react";
import { ArrowRight, Hash } from "lucide-react";
import type { Page } from "../../types";

interface CountingExamplesFoldProps {
  go: (p: Page) => void;
}

const countingExamples = [
  {
    label: "Example 1",
    number: "7284.6",
    badge: "5 Significant Figures",
    note: "Every non-zero digit counts, so all five digits are significant.",
  },
  {
    label: "Example 2",
    number: "0.000390",
    badge: "3 Significant Figures",
    note: "The zeros before 3 only hold the decimal place, but the final zero after 9 counts.",
  },
  {
    label: "Example 3",
    number: "20075",
    badge: "5 Significant Figures",
    note: "The zeros sitting between non-zero digits are always significant.",
  },
  {
    label: "Example 4",
    number: "64.2000",
    badge: "6 Significant Figures",
    note: "Trailing zeros written after a decimal point show measured precision, so they count.",
  },
];

export function CountingExamplesFold({ go }: CountingExamplesFoldProps) {
  return (
    <section id="counting-examples" className=" px-4 py-5 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Hash size={13} />
            Counting Significant Figures Examples
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Counting Significant Figures Examples
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Work through these examples of significant figures to spot non-zero digits, sandwiched zeros, leading zeros, and trailing zeros after a decimal point.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {countingExamples.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#dce5ed] bg-white p-5 sm:p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#607184]">
                {item.label}
              </p>

              <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
                {item.number}
              </p>

              <span className="mt-3 inline-block rounded-full border border-emerald-200 bg-[#e2f9ea] px-3 py-1 text-xs font-semibold text-[#15803d]">
                {item.badge}
              </span>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => go("rules" as Page)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5"
          >
            <span>Learn All Significant Figures Rules</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
