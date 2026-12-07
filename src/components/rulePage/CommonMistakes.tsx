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
    wrong: "0.00093 = 5",
    correct: "0.00093 = 2",
    wrongText: "5 significant figures (zeros were counted).",
    correctText: "2 significant figures.",
    tip: "Zeros before the first non-zero digit only mark the decimal place.",
  },
  {
    id: 2,
    title: "Using the Wrong Rule for Addition",
    wrong: "0.52 + 14.3 = 15",
    correct: "0.52 + 14.3 = 14.82 → 14.8",
    wrongText: "Rounded by sig figs instead of decimal places.",
    correctText: "Follow decimal places to round cleanly to 14.8.",
    tip: "Addition and subtraction go by decimal places, not by the count of sig figs.",
  },
];

export default function CommonMistakes() {
  return (
    <section className="relative overflow-hidden bg-white pb-14 ">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600">
            <AlertCircle size={15} />
            WATCH OUT
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl lg:text-4xl">
            Common Mistakes With{" "}
            <span className="text-[#2876b9]">Significant Figures Rules</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#607184] sm:text-base">
            Most lost marks come from a handful of habits. Here are the two that
            show up most.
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
