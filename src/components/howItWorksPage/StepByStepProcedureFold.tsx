import React, { useState } from "react";
import { CheckCircle2, ListOrdered } from "lucide-react";

const procedures = [
  {
    id: "counting",
    tab: "Counting & Notation: 0.004560",
    input: "0.004560",
    steps: [
      {
        title: "Locate the first non-zero digit",
        detail: "Scan left to right and skip leading placeholder zeros (0.00). The first non-zero digit is 4.",
        badge: "Skip 0.00",
      },
      {
        title: "Count non-zero and captive digits",
        detail: "Include all non-zero digits: 4, 5, and 6 contribute 3 significant figures.",
        badge: "4, 5, 6",
      },
      {
        title: "Evaluate trailing zeros",
        detail: "Because the number has an explicit decimal point, the final trailing 0 indicates measured precision and counts.",
        badge: "Include final 0",
      },
      {
        title: "Output total & normalized forms",
        detail: "Report 4 significant figures, scientific notation (4.560 × 10⁻³), and E-notation (4.560e-3).",
        badge: "4 Sig Figs",
      },
    ],
    finalResult: "4 Significant Figures (4.560 × 10⁻³)",
  },
  {
    id: "arithmetic",
    tab: "Rounding & Multiplication: 4.56 × 1.4",
    input: "4.56 × 1.4",
    steps: [
      {
        title: "Compute raw exact product",
        detail: "Multiply full-precision values first without premature intermediate rounding: 4.56 × 1.4 = 6.384.",
        badge: "Raw: 6.384",
      },
      {
        title: "Compare operand significant figures",
        detail: "Count each input: 4.56 has 3 significant figures; 1.4 has 2 significant figures.",
        badge: "Min = 2 SF",
      },
      {
        title: "Identify rounding & decision digits",
        detail: "Keep the first 2 significant digits (6 and 3). The next decision digit is 8 (≥ 5), so round 3 up to 4.",
        badge: "Round Up",
      },
      {
        title: "Report final rounded answer",
        detail: "Return 6.4 with step-by-step justification citing the least precise factor (1.4).",
        badge: "Result: 6.4",
      },
    ],
    finalResult: "6.4 (2 Significant Figures)",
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
            Worked Walkthrough
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Step-by-Step Calculation Procedure
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Follow the exact sequence our engine executes on two classic
            problems.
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
              Verified Output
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
