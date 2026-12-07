import React from "react";
import { Divide, X } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const examples = [
  {
    icon: X,
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Multiplication with Significant Figures",
    description:
      "If multiplying numbers, the answer should have the same number of significant figures as the factor with the least number of significant figures.",
    expression: "4.56 × 1.4",
    step1Label: "Step 1 – Multiply the numbers",
    step1Value: "4.56 × 1.4 = 6.384",
    step2Label: "Step 2 – Count significant figures",
    bullets: [
      "4.56 = 3 significant figures",
      "1.4 = 2 significant figures",
    ],
    step3Label: "Step 3 – Round to 2 significant figures",
    finalAnswer: "6.4",
  },
  {
    icon: Divide,
    badgeClass: "bg-sky-50 text-[#174f84] border-blue-200",
    title: "Division with Significant Figures",
    description:
      "The rule of division is the same as that of multiplication. The answer should contain the same number of significant figures as the value with the least number of significant figures.",
    expression: "9.876 ÷ 1.2",
    step1Label: "Step 1 – Divide the numbers",
    step1Value: "9.876 ÷ 1.2 = 8.23",
    step2Label: "Step 2 – Count significant figures",
    bullets: [
      "9.876 = 4 significant figures",
      "1.2 = 2 significant figures",
    ],
    step3Label: "Step 3 – Round to 2 significant figures",
    finalAnswer: "8.2",
  },
];

export function ArithmeticMulDivFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">

       <SectionHeading
  badge="Multiplication and Division"
  title="Significant Figure Rules for Multiplication and Division"
/>
        <div className="grid gap-6 lg:grid-cols-2">
          {examples.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-7 shadow-2xs"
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
                  <div className="mt-5 rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
                      Solved Example
                    </p>
                    <p className="mt-3 text-center font-mono text-xl sm:text-2xl font-bold text-[#0a2b4b]">
                      {item.expression}
                    </p>

                    <div className="my-4 border-t border-slate-200/70" />

                    <div className="space-y-3">
                      <div>
                        <p className="text-[11px] font-medium text-[#607184]">
                          {item.step1Label}
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold text-[#102e50]">
                          {item.step1Value}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#607184]">
                          {item.step2Label}
                        </p>
                        <ul className="mt-1 space-y-1 text-xs sm:text-sm font-mono text-[#102e50]">
                          {item.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#2f75bd]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1">
                        <p className="text-[11px] font-medium text-[#607184]">
                          {item.step3Label}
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
