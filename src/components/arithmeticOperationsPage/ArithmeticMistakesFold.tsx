import React from "react";
import { AlertCircle, CircleX } from "lucide-react";

const mistakes = [
  {
    title: "Using Significant Figures for Addition",
    desc: "Addition and subtraction obey decimal place rules, rather than fewest significant figures rules.",
  },
  {
    title: "Using Decimal Places when Multiplying",
    desc: "The rule for multiplication and division is the fewest significant figures, not the decimal places.",
  },
  {
    title: "Rounding Figures Too Early",
    desc: "Do not round in between calculations. Record additional digits and round only the final answer.",
  },
  {
    title: "Ignoring Exact Numbers",
    desc: "If there are any counted or defined numbers, they will have unlimited significant places and will not change the answer of the rounding.",
  },
];

export function ArithmeticMistakesFold() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-red-600">
            <AlertCircle size={13} />
            Avoid These Errors
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Common Mistakes While Using Significant Figures in Calculations
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {mistakes.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-[#f2d6d6] bg-[#fff9f9] p-5 sm:p-6 shadow-2xs"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100/70 text-red-600">
                <CircleX size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#0a2b4b]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
