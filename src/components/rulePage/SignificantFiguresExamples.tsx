"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const LEFT_STICKY_TOP = 96; // matches lg:top-24 (6rem)
const CARD_TOP_BASE = 96;
const CARD_TOP_STEP = 14;

const examples = [
  {
    number: "01",
    title: "Rounding Down",
    question: "Round 6.8349 to 3 significant figures.",
    original: "6.8349",
    result: "6.83",
    steps: [
      "The first three digits are 6, 8 and 3.",
      "The next number is: 4",
      "If the 4 is less than the 5, don't change the third digit.",
    ],
  },
  {
    number: "02",
    title: "Rounding a Small Decimal",
    question: "Round 0.0020578 to 2 significant figures.",
    original: "0.0020578",
    result: "0.0021",
    steps: [
      "Ignore leading zeros (which won't affect the result).",
      "The first non zero digit is 2 and the first digit is 2.",
      "The next digit is 5 (and more digits follow), round 0 up to 1.",
    ],
  },
  {
    number: "03",
    title: "Rounding a Large Number",
    question: "Round 54,820 to 3 significant figures.",
    original: "54,820",
    result: "5.48 × 10⁴",
    steps: [
      "The first three significant digits are 5, 4 and 8.",
      "The next digit is 2, so 8 remains unchanged.",
      "Write the result in scientific notation to keep the precision clear.",
    ],
  },
  {
    number: "04",
    title: "Counting Zeros",
    question: "How many significant figures are in 400.0?",
    original: "400.0",
    result: "4 Significant Figures",
    steps: [
      "The number 4 is non-zero and so it counts.",
      "The two zeros at the end of the 4 are significant because they are between 4 and the ending zero before the decimal point.",
      "The final zero is at the end after the decimal place, and counts. Total: 4.",
    ],
  },
];

export function SignificantFiguresExamples() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [leftStickyMinHeight, setLeftStickyMinHeight] = useState<number | null>(null);

  useEffect(() => {
    const updateHeight = () => {
      const maxStickyBottom = cardRefs.current.reduce((maxBottom, el, index) => {
        if (!el) return maxBottom;
        const cardTop = CARD_TOP_BASE + index * CARD_TOP_STEP;
        return Math.max(maxBottom, cardTop + el.offsetHeight);
      }, 0);

      if (maxStickyBottom > 0) {
        setLeftStickyMinHeight(Math.max(0, maxStickyBottom - LEFT_STICKY_TOP));
      }
    };

    updateHeight();

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateHeight) : null;
    cardRefs.current.forEach((el) => {
      if (el && observer) observer.observe(el);
    });
    window.addEventListener("resize", updateHeight);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-30">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Content */}
          <div className="lg:col-span-4">
            <div
              className="lg:sticky lg:top-44 lg:min-h-[var(--left-sticky-h)]"
              style={
                leftStickyMinHeight !== null
                  ? ({ "--left-sticky-h": `${leftStickyMinHeight}px` } as React.CSSProperties)
                  : undefined
              }
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-[#f4f8fc] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
                <BookOpen size={14} />
                LEARN BY DOING
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#142c44] sm:text-4xl">
                Worked Examples of Significant Figures Rules
              </h2>

              <p className="mt-5 text-base leading-8 text-[#607184]">
                Follow each short solution to see the rules for significant
                figures applied one step at a time.
              </p>
            </div>
          </div>

          {/* Right Sticky Stacking Cards */}
          <div className="lg:col-span-8">
            <div className="relative">
              {examples.map((example, index) => (
                <article
                  key={example.number}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`relative lg:sticky ${
                    index < examples.length - 1 ? "mb-8" : "mb-0"
                  }`}
                  style={{
                    top: `${CARD_TOP_BASE + index * CARD_TOP_STEP}px`,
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
