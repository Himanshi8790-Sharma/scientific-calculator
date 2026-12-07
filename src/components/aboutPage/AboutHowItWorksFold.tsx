import React from "react";
import {
  ArrowRight,
  Target,
  Hash,
  ScanSearch,
  CheckCircle2,
} from "lucide-react";
import type { Page } from "../../types";

interface AboutHowItWorksFoldProps {
  go: (p: Page) => void;
}

const steps = [
  {
    number: "01",
    icon: Hash,
    title: "Input Your Values",
    desc: "Type in any number or valid mathematical statement to start computing.",
    exampleLabel: "Example Input",
    exampleValue: "0.007825",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "Analyze Number Precision",
    desc: "The calculator identifies significant digits, recognizes patterns in numbers and applies the rules of significant figures.",
    exampleLabel: "Rules Identified",
    bullets: [
      "Leading Zeros",
      "Significant Digits",
      "Trailing Zeros",
    ],
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Get Your Answer",
    desc: "Get your calculated answer and a well-explained description of the significant figures in your calculation and how you arrived at the final answer.",
    exampleLabel: "Calculation Result",
    exampleValue: "Significant Figures: 4",
  },
];

export function AboutHowItWorksFold({ go }: AboutHowItWorksFoldProps) {
  return (
    <section className="overflow-hidden bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm sm:px-4 sm:text-xs">
            <Target size={15} />
            How It Works
          </span>

          <h2 className="mt-5 text-[27px] font-bold leading-tight tracking-tight text-[#0a2b4b] sm:text-3xl md:text-4xl lg:text-[42px]">
           Know how each 
            <span className="block text-[#2f75bd]">
              calculation was made
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-7 text-[#607184] sm:text-sm sm:leading-8 md:text-base">
            Know how we use our calculator to simplify the significant figures in an easy way, obtaining accurate results, and learning the reasoning behind the results.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative flex min-w-0 flex-col rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-[0_4px_16px_rgba(16,46,80,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8d4ec] hover:shadow-[0_12px_28px_rgba(16,46,80,0.07)] sm:p-6 lg:p-7"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891] transition-all duration-300 group-hover:bg-[#185891] group-hover:text-white sm:h-12 sm:w-12">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-bold tracking-tight text-[#e6eef6] sm:text-4xl">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-6 flex-1">
                  <h3 className="text-lg font-bold leading-snug text-[#0a2b4b] sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[#607184] sm:text-sm">
                    {step.desc}
                  </p>
                </div>

                {/* Step-specific Example */}
                {index === 0 && (
                  <div className="mt-6 rounded-xl border border-[#e4ebf2] bg-[#f8fbfe] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8a9bad]">
                      Example Input
                    </span>
                    <p className="mt-2 break-all font-mono text-lg font-bold tracking-wide text-[#102e50] sm:text-xl">
                      0.004560
                    </p>
                  </div>
                )}

                {index === 1 && (
                  <div className="mt-6 rounded-xl border border-[#e4ebf2] bg-[#f8fbfe] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8a9bad]">
                      Rule Applied
                    </span>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#185891]">
                        Leading zeros
                      </span>
                      <span className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#185891]">
                        Trailing zeros
                      </span>
                    </div>
                  </div>
                )}

                {index === 2 && (
                  <div className="mt-6 rounded-xl border border-[#c6f0d3] bg-[#effaf3] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#4b8b60]">
                      Calculated Result
                    </span>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#166534] sm:text-sm">
                        Significant Figures
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#15803d]">
                        4
                      </span>
                    </div>
                  </div>
                )}

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-6 right-6 h-[2px] scale-x-0 bg-[#2f75bd] transition-transform duration-300 group-hover:scale-x-100" />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-sm sm:mt-10 sm:flex-row sm:p-7 lg:p-8">
          <div className="text-center sm:text-left">
            <h3 className="text-base font-bold text-[#0a2b4b] sm:text-lg">
              Set to explore accurate calculations?
            </h3>
            <p className="mt-1 text-xs leading-6 text-[#607184] sm:text-sm">
              Test your number skills and find out how easy it is to work out significant figure calculations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => go("home")}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d3c6a] sm:w-auto"
          >
           Use Our Sig Fig Calculator
            <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </section>
  );
}