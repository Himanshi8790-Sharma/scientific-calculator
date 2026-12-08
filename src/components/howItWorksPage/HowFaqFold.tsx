import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const howFaqs = [
  {
    question:
      "1. How does a significant figure calculator find out the number of significant figures?",
    answer:
      "The calculator uses the standard significant figure rules to recognize meaningful digits. It takes into account non-zero digits, zeros between significant digits, leading zeros and trailing zeros (when used in decimal notation).",
  },
  {
    question:
      "2. Am I able to round decimal numbers to a certain number of significant figures?",
    answer:
      "Yes. Put in your number, pick the desired precision and obtain the rounded number. The calculator rounds the final digits based on the rounding convention used.",
  },
  {
    question:
      "3. What is the difference between scientific notation and E-notation?",
    answer:
      "In both forms very large or very small numbers are expressed in a compact way. In scientific notation, the powers of ten are indicated, and in E-notation the letter E is used to show the exponent.",
  },
  {
    question:
      "4. May I have scientific/academic calculations done on the calculator?",
    answer:
      "Yes. It can be used for chemistry, physics, mathematics and engineering calculations involving significant figures, decimal precision, rounding and scientific notation.",
  },
];

export function HowFaqFold() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 ">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center max-w-2xl mx-auto" data-gsap="reveal">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#607184]">
            Quick answers about our calculation logic, rounding conventions, and
            browser privacy.
          </p>
        </div>

        <div className="space-y-3" data-gsap="reveal">
          {howFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-blue-300 bg-white shadow-sm ring-1 ring-blue-100"
                    : "border-[#dce5ed] bg-white hover:border-blue-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0a2b4b]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#174f84] bg-[#174f84] text-white"
                        : "border-blue-200 bg-[#f8fbfe] text-[#174f84]"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-[#fbfdff] px-5 pb-5 pt-3.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
