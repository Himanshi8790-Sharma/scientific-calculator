import React from "react";
import { SectionHeading } from "../common/SectionHeading";

const mixedSteps = [
  { label: "Step 1 – Multiply", value: "2.5 × 3.42 = 8.55" },
  { label: "Step 2 – Add", value: "8.55 + 13.681 = 22.231" },
  { label: "Step 3 – Subtract", value: "22.231 − 0.5 = 21.731" },
];

export function ArithmeticMixedFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        {/* <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Significant Figures in Mixed Arithmetic Operations
          </h2>
          <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed text-[#607184]">
            Some calculations involve more than one arithmetic operation. In
            these cases, follow the order of operations and keep extra digits
            during intermediate steps. Round the final answer only.
          </p>
        </div> */}


           <SectionHeading
          badge="Significant Figures in Mixed Arithmetic Operations"
          title="Significant Figures in Mixed Arithmetic Operation"
          description="Some calculations involve more than one arithmetic operation. In
            these cases, follow the order of operations and keep extra digits
            during intermediate steps. Round the final answer only"
        />

        <div className="rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-8 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
            Solved Example
          </p>

          <p className="mt-4 text-center font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b] break-words">
            (2.5 × 3.42) + 13.681 − 0.5
          </p>

          <div className="my-6 border-t border-slate-100" />

          <div className="grid gap-4 sm:grid-cols-3">
            {mixedSteps.map((step) => (
              <div
                key={step.label}
                className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-4"
              >
                <p className="text-xs font-medium text-[#607184]">
                  {step.label}
                </p>
                <p className="mt-1.5 font-mono text-sm sm:text-base font-bold text-[#0a2b4b]">
                  {step.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#166534]">
                  Step 4 – Round the final result
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#166534]">
                  The least precise decimal place is 1 decimal place.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-3xl font-bold text-[#15803d]">
                  21.7
                </span>
                <span className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-[#15803d]">
                  Final Answer
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
