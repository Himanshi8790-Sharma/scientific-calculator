import React from "react";
import {
  CircleX,
  CircleCheck,
  ArrowRight,
  AlertCircle,
  Lightbulb,
} from "lucide-react";

const mistakes = [
  {
    id: 1,
    title: "Counting Leading Zeros",
    wrong: "0.0045 = 5",
    correct: "0.0045 = 2",
    wrongText: "Counting leading zeros as significant digits.",
    correctText: "Only 4 and 5 count as significant digits.",
    tip: "Zeros before the first non-zero digit are never significant.",
  },
  {
    id: 2,
    title: "Incorrect Decimal Places",
    wrong: "12.1 + 1.72 = 13.82",
    correct: "13.8",
    wrongText: "Keeping too many decimal places in the result.",
    correctText: "Round to one decimal place.",
    tip: "For addition and subtraction, follow the least number of decimal places.",
  },
];

export default function CommonMistakes() {
  return (
    <section className="relative overflow-hidden bg-white pb-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600">
            <AlertCircle size={15} />
            Avoid These Errors
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl lg:text-4xl">
            Common Significant Figures{" "}
            <span className="text-[#2876b9]">Mistakes</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#607184] sm:text-base">
            Learn from common mistakes and understand the correct way to count,
            calculate, and round significant figures.
          </p>
        </div>

        {/* 2 Column Mistakes Grid */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6">
          {mistakes.map((item) => (
            <div
              key={item.id}
              className="flex h-full flex-col rounded-2xl border border-[#e4ebf2] bg-[#f9fbfd] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
            >
              {/* Card Heading */}
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fc] text-sm font-bold text-[#2876b9]">
                  0{item.id}
                </span>

                <h3 className="text-base font-bold text-[#142c44] sm:text-lg">
                  {item.title}
                </h3>
              </div>

              {/* Vertical Comparison */}
              <div className="flex flex-1 flex-col gap-3">
                {/* Incorrect */}
                <div className="rounded-xl border border-red-200 bg-[#fff3f3] p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <CircleX size={19} className="shrink-0 text-red-500" />

                    <span className="text-sm font-bold text-red-600">
                      Incorrect
                    </span>
                  </div>

                  <h4 className="mb-2 break-words text-xl font-bold tracking-tight text-[#bd344c] sm:text-2xl">
                    {item.wrong}
                  </h4>

                  <p className="text-sm leading-6 text-[#a34d5c]">
                    {item.wrongText}
                  </p>
                </div>

                {/* Correct */}
                <div className="rounded-xl border border-emerald-200 bg-[#effcf5] p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <CircleCheck
                      size={19}
                      className="shrink-0 text-emerald-600"
                    />

                    <span className="text-sm font-bold text-emerald-700">
                      Correct
                    </span>
                  </div>

                  <h4 className="mb-2 break-words text-xl font-bold tracking-tight text-[#087c59] sm:text-2xl">
                    {item.correct}
                  </h4>

                  <p className="text-sm leading-6 text-[#397b65]">
                    {item.correctText}
                  </p>
                </div>
              </div>

              {/* Remember This */}
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#dceaf6] bg-white p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf5fd] text-[#2876b9]">
                  <Lightbulb size={18} />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#2876b9]">
                    Remember This
                  </p>

                  <p className="text-sm leading-6 text-[#607184]">{item.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
       
      </div>
    </section>
  );
}
