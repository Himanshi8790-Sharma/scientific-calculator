import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Page } from "../../types";

interface AddSubtractExamplesFoldProps {
  go: (p: Page) => void;
}

const operations = [
  {
    type: "Addition",
    expression: "25.4 + 3.762",
    result: "29.2",
    note: "25.4 + 3.762 = 29.162, which rounds to 29.2 (one decimal place).",
  },
  {
    type: "Subtraction",
    expression: "40.18 − 6.8",
    result: "33.4",
    note: "40.18 − 6.8 = 33.38, which rounds to 33.4 (one decimal place).",
  },
];

export function AddSubtractExamplesFold({ go }: AddSubtractExamplesFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-8 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            Addition &amp; Subtraction Examples
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Addition and Subtraction: Match the Decimal Places
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Here the answer goes after the number that has the least decimal places because your result is only as precise as your least precise measure.
          </p>
        </div>

        {/* 2-Column Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {operations.map((op) => (
            <div
              key={op.type}
              className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
                {op.type}
              </p>

              <p className="mt-3 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
                {op.expression}
              </p>

              <div className="my-3 flex items-center text-[#8da2b5]">
                <ArrowDown size={20} />
              </div>

              <div className="inline-block rounded-xl border border-emerald-200 bg-[#e2f9ea] px-4 py-1.5 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                {op.result}
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#607184]">
                {op.note}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => go("rules" as Page)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a]"
          >
            <span>Learn More About Arithmetic Operations</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
