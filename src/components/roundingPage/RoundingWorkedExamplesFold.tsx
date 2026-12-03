import React from "react";
import { ArrowRight, Info } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const workedExamples = [
  {
    label: "Example 1",
    number: "456.78",
    sigFigs: "3 Significant Figures",
    answer: "457",
  },
  {
    label: "Example 2",
    number: "23.456",
    sigFigs: "4 Significant Figures",
    answer: "23.46",
  },
  {
    label: "Example 3",
    number: "0.007856",
    sigFigs: "2 Significant Figures",
    answer: "0.0079",
  },
  {
    label: "Example 4",
    number: "9876",
    sigFigs: "2 Significant Figures",
    answer: "9.9 × 10³",
  },
];

export function RoundingWorkedExamplesFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-9 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Worked Rounding Examples
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Practice rounding whole numbers, decimals, and small values step by step.
          </p>
        </div> */}
        <SectionHeading
  badge="Rounding Examples"
  title="Worked Rounding Examples"
  description=" Practice rounding whole numbers, decimals, and small values step by step."
/>

        {/* 2x2 Cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {workedExamples.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#185891]">
                  {item.label}
                </span>
                <span className="rounded-full border border-[#dce5ed] bg-[#f4f8fc] px-3 py-0.5 text-[11px] font-semibold text-[#607184]">
                  Worked Example
                </span>
              </div>

              <div className="mt-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
                  {item.number}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#607184]">
                  {item.sigFigs}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-[#c6f0d3] bg-[#effaf3] px-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#166534]">
                  Answer
                  <ArrowRight size={14} />
                </span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-[#15803d]">
                  {item.answer}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-white px-5 py-4 text-xs sm:text-sm text-[#315b83] shadow-2xs">
          <Info size={17} className="mt-0.5 shrink-0 text-[#2f75bd]" />
          <p>
            For whole numbers, scientific notation is used where necessary to
            make the significant figures unambiguous.
          </p>
        </div>
      </div>
    </section>
  );
}
