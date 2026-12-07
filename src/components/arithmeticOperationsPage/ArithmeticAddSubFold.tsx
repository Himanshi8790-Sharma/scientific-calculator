import React from "react";
import { Minus, Plus } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const examples = [
  {
    icon: Plus,
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Addition with Significant Figures",
    description:
      "If measured values are added together the final answer should be rounded to the same number of decimal places as the value that has the least decimal places.",
    expression: "12.11 + 18.0 + 1.013",
    steps: [
      { label: "Step 1 – Calculate the exact sum", value: "12.11 + 18.0 + 1.013 = 31.123" },
      { label: "Step 2 – Find the fewest decimal places", value: "18.0 has 1 decimal place." },
    ],
    finalLabel: "Step 3 – Round the answer",
    finalAnswer: "31.1",
  },
  {
    icon: Minus,
    badgeClass: "bg-blue-50 text-[#174f84] border-blue-200",
    title: "Subtraction with Significant Figures",
    description:
      "Subtraction will be done in the same way as addition; place value will be used. Use the number of decimal places of the original measurements to round the final answer.",
    expression: "45.67 − 2.3",
    steps: [
      { label: "Step 1 – Subtract the numbers", value: "45.67 − 2.3 = 43.37" },
      { label: "Step 2 – Check decimal places", value: "2.3 has 1 decimal place." },
    ],
    finalLabel: "Step 3 – Round to 1 decimal place",
    finalAnswer: "43.4",
  },
];

export function ArithmeticAddSubFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">

<SectionHeading
  badge="Addition and Subtraction"
  title="Understanding Significant Figure Rules for Addition and Subtraction"
  // description="Learn how to apply decimal-place rules and round answers correctly when adding or subtracting measurements."
/>
        <div className="grid gap-6 lg:grid-cols-2">
          {examples.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border ${item.badgeClass}`}
                    >
                      <LucideIcon size={16} />
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-[#0a2b4b]">
                      {item.title}
                    </h2>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
                    {item.description}
                  </p>

                  {/* Solved Example Card */}
                  <div className="mt-5 rounded-2xl border border-[#dce5ed] bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
                      Solved Example
                    </p>
                    <p className="mt-3 text-center font-mono text-xl sm:text-2xl font-bold text-[#0a2b4b]">
                      {item.expression}
                    </p>

                    <div className="my-4 border-t border-slate-100" />

                    <div className="space-y-3">
                      {item.steps.map((step) => (
                        <div key={step.label}>
                          <p className="text-[11px] font-medium text-[#607184]">
                            {step.label}
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold text-[#102e50]">
                            {step.value}
                          </p>
                        </div>
                      ))}

                      <div className="pt-1">
                        <p className="text-[11px] font-medium text-[#607184]">
                          {item.finalLabel}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#c6f0d3] bg-[#effaf3] px-4 py-2.5">
                          <span className="font-mono text-2xl font-bold text-[#15803d]">
                            {item.finalAnswer}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#15803d] border border-emerald-200">
                            Final Answer
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
