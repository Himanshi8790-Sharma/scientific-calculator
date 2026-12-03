import React from "react";
import { ArrowRight, Hash } from "lucide-react";
import type { Page } from "../../types";

interface CountingExamplesFoldProps {
  go: (p: Page) => void;
}

const countingExamples = [
  {
    label: "Example 1",
    number: "456.78",
    badge: "5 Significant Figures",
    note: "All five digits are significant.",
  },
  {
    label: "Example 2",
    number: "0.00450",
    badge: "3 Significant Figures",
    note: "Leading zeros are not significant.",
  },
  {
    label: "Example 3",
    number: "1005",
    badge: "4 Significant Figures",
    note: "Zeros between non-zero digits count.",
  },
  {
    label: "Example 4",
    number: "12.300",
    badge: "5 Significant Figures",
    note: "Trailing decimal zeros are significant.",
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
            Counting Rules
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Counting Significant Figures Examples
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Practice recognizing non-zero digits, captive zeros, leading zeros, and trailing decimal zeros.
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
