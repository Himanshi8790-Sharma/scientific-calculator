"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const examples = [
  {
    number: "01",
    title: "Rounding to 3 Significant Figures",
    question: "Round 45.678 to 3 significant figures",
    original: "45.678",
    result: "45.7",
    steps: [
      "Identify the first three digits: 4, 5, and 6.",
      "Look at the next digit, which is 7.",
      "Since 7 is greater than 5, round 6 up to 7.",
    ],
  },
  {
    number: "02",
    title: "Rounding Decimal Numbers",
    question: "Round 0.006789 to 2 significant figures",
    original: "0.006789",
    result: "0.0068",
    steps: [
      "Ignore the leading zeros because they are not significant.",
      "The first two significant digits are 6 and 7.",
      "The next digit is 8, so round 7 up to 8.",
    ],
  },
  {
    number: "03",
    title: "Rounding Whole Numbers",
    question: "Round 8765 to 2 significant figures",
    original: "8765",
    result: "8.8 × 10³",
    steps: [
      "Identify the first two significant digits: 8 and 7.",
      "The next digit is 6.",
      "Round 7 up to 8 and express the result in scientific notation.",
    ],
  },
  {
    number: "04",
    title: "Identifying Trailing Zeros",
    question: "How many significant figures are in 12.300?",
    original: "12.300",
    result: "5 Significant Figures",
    steps: [
      "Count all non-zero digits: 1, 2, and 3.",
      "The two zeros at the end are after the decimal point.",
      "Trailing decimal zeros are significant, giving a total of 5.",
    ],
  },
];

export function SignificantFiguresExamples() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">

<div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Content */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-[#f4f8fc] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
                <BookOpen size={14} />
                Learn With Examples
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#142c44] sm:text-4xl">
                Significant Figures Examples
              </h2>

              <p className="mt-5 text-base leading-8 text-[#607184]">
                Understand how to solve significant figures problems with
                simple, step-by-step explanations. Explore practical examples
                and learn each calculation clearly.
              </p>

            </div>
          </div>

          {/* Right Sticky Stacking Cards */}
          <div className="lg:col-span-8">

            <div className="relative pb-10">

              {examples.map((example, index) => (
                <article
                  key={example.number}
                  className="relative mb-8 lg:sticky"
                  style={{
                    top: `${110 + index * 20}px`,
                    zIndex: index + 1,
                  }}
                >

                  <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-[0_8px_30px_rgba(16,46,80,0.10)]">

                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8eef4] bg-[#f5f8fc] px-4 py-4 sm:px-7">

                      <div className="flex items-center gap-3">

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e2edf9] text-sm font-bold text-[#2472ae]">
                          {example.number}
                        </span>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8191a2] sm:text-xs">
                            Example {example.number}
                          </p>

                          <h3 className="mt-0.5 text-sm font-bold text-[#142c44] sm:text-base">
                            {example.title}
                          </h3>
                        </div>

                      </div>

                      <span className="rounded-full border border-[#dce5ed] bg-white px-3 py-1 text-[10px] font-semibold text-[#607184] sm:text-xs">
                        Step-by-step
                      </span>

                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-7">

                      <h4 className="text-sm font-semibold leading-6 text-[#142c44] sm:text-base">
                        {example.question}
                      </h4>

                      {/* Calculation */}
                      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-[#f4f8fc] px-4 py-4 sm:gap-5 sm:px-6 sm:py-5">

                        <span className="break-all font-mono text-xl font-bold text-[#142c44] sm:text-3xl">
                          {example.original}
                        </span>

                        <ArrowRight
                          size={20}
                          className="shrink-0 text-[#94a3b3]"
                        />

                        <span className="break-all font-mono text-xl font-bold text-[#2472ae] sm:text-3xl">
                          {example.result}
                        </span>

                      </div>

                      {/* Steps */}
                      <div className="mb-5 mt-5 sm:mb-6 sm:mt-7">

                        <div className="mb-4 flex items-center gap-2">
                          <Lightbulb
                            size={18}
                            className="text-[#2472ae]"
                          />

                          <h4 className="text-sm font-bold text-[#142c44]">
                            How to Solve
                          </h4>
                        </div>

                        <div className="space-y-3">

                          {example.steps.map((step, stepIndex) => (
                            <div
                              key={stepIndex}
                              className="flex items-start gap-3"
                            >

                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef5fc] text-xs font-bold text-[#2472ae]">
                                {stepIndex + 1}
                              </span>

                              <p className="pt-0.5 text-xs leading-5 text-[#607184] sm:text-sm sm:leading-6">
                                {step}
                              </p>

                            </div>
                          ))}

                        </div>
                      </div>

                      {/* Final Answer */}
                      <div className="flex items-center gap-3 rounded-xl border border-[#d7eee1] bg-[#f0faf4] px-4 py-3 sm:py-4">

                        <CheckCircle2
                          size={20}
                          className="shrink-0 text-[#159765]"
                        />

                        <div className="min-w-0">

                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#55856c]">
                            Final Answer
                          </p>

                          <p className="mt-0.5 break-words text-base font-bold text-[#159765] sm:text-lg">
                            {example.result}
                          </p>

                        </div>
                      </div>

                    </div>
                  </div>
                </article>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
