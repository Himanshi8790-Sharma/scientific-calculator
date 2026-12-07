import React from "react";
import { AlertCircle, CircleX } from "lucide-react";

const mistakes = [
  {
    title: "Miscounting Leading Zeros",
    desc: "Assuming zeros at the beginning of a number are significant.",
  },
  {
    title: "Overlooking the Next Digit",
    desc: "Rounding a number without checking the digit that follows.",
  },
  {
    title: "Mixing Up Decimal Places and Significant Figures",
    desc: "Treating decimal places and significant figures as the same thing.",
  },
  {
    title: "Rounding Numbers Too Soon",
    desc: "Removing extra digits before completing all calculation steps.",
  },
];

export function RoundingMistakesFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-red-600">
            <AlertCircle size={13} />
            Watch Out For
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Common Rounding Errors to Watch Out For
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {mistakes.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-[#f2d6d6] bg-white p-5 sm:p-6 shadow-2xs"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <CircleX size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#0a2b4b]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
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
