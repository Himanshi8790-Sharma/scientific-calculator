import React, { useState } from "react";
import { CheckCircle2, ListOrdered } from "lucide-react";

const procedures = [
  {
    id: "counting",
    tab: "Significant Figures: 0.007825",
    input: "0.007825",
    steps: [
      {
        title: "Step 1 – Identify the First Significant Digit",
        detail: "Start scanning from the left and ignore all leading zeros. The first significant digit is 7.",
        badge: "Skip 0.00",
      },
      {
        title: "Step 2 – Identify Significant Digits",
        detail: "Count all meaningful digits: 7, 8, 2, 5. These represent 4 significant figures.",
        badge: "7, 8, 2, 5",
      },
      {
        title: "Step 3 – Determine Decimal Precision",
        detail: "Check the decimal placement and identify how the value should be represented without changing its precision.",
        badge: "4 Digits",
      },
      {
        title: "Step 4 – Generate Standard & Scientific Forms",
        detail: "Convert the value into scientific notation and E-notation while preserving its significant figures.",
        badge: "4 Sig Figs",
      },
    ],
    finalResult: "4 Significant Figures (7.825 × 10⁻³)",
  },
  {
    id: "arithmetic",
    tab: "Rounding & Multiplication: 12.48 × 2.5",
    input: "12.48 × 2.5",
    steps: [
      {
        title: "Compute raw exact product",
        detail: "Multiply full-precision values first without premature intermediate rounding: 12.48 × 2.5 = 31.2.",
        badge: "Raw: 31.2",
      },
      {
        title: "Compare operand significant figures",
        detail: "Count each input: 12.48 has 4 significant figures; 2.5 has 2 significant figures.",
        badge: "Min = 2 SF",
      },
      {
        title: "Identify rounding & decision digits",
        detail: "Keep the first 2 significant digits (3 and 1). The next digit is 2 (< 5), so 1 stays unchanged.",
        badge: "Keep 31",
      },
      {
        title: "Report final rounded answer",
        detail: "Return 31 with step-by-step justification citing the least precise factor (2.5).",
        badge: "Result: 31",
      },
    ],
    finalResult: "31 (2 Significant Figures)",
  },
];

export function StepByStepProcedureFold() {
  const [selectedId, setSelectedId] = useState("counting");
  const active = procedures.find((p) => p.id === selectedId) || procedures[0];

  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center max-w-2xl mx-auto" data-gsap="reveal">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <ListOrdered size={13} />
            CALCULATION WALKTHROUGH
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Understanding Every Step Behind the Result
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Know how the calculator processes numerical expressions and delivers
            accurate results through a structured calculation sequence.
          </p>
        </div>

        {/* Example Switcher */}
        <div className="mb-6 flex flex-wrap justify-center gap-2.5">
          {procedures.map((proc) => (
            <button
              key={proc.id}
              type="button"
              onClick={() => setSelectedId(proc.id)}
              className={`rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                selectedId === proc.id
                  ? "border-[#174f84] bg-[#174f84] text-white shadow-sm"
                  : "border-[#dce5ed] bg-[#f8fbfe] text-[#102e50] hover:border-blue-300"
              }`}
            >
              {proc.tab}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Card */}
        <div
          data-gsap="reveal"
          className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-5 sm:p-8 shadow-2xs"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#607184]">
              Input Expression
            </span>
            <span className="font-mono text-lg sm:text-xl font-bold text-[#0a2b4b]">
              {active.input}
            </span>
          </div>

          <div className="relative space-y-5 pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-blue-200">
            {active.steps.map((step, index) => (
              <div key={step.title} className="relative">
                <span className="absolute -left-6 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#174f84] text-[11px] font-bold text-white ring-4 ring-[#f8fbfe]">
                  {index + 1}
                </span>

                <div className="rounded-2xl border border-[#dce5ed] bg-white p-4 sm:p-5 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#0a2b4b]">
                      {step.title}
                    </h3>
                    <span className="rounded-lg bg-[#edf5fc] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#185891]">
                      {step.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] px-5 py-3.5">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#166534]">
              <CheckCircle2 size={17} className="text-[#159765]" />
              Verified Result
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-[#15803d]">
              {active.finalResult}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
