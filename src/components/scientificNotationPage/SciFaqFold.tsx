import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const sciFaqs = [
  {
    question: "1. What is scientific notation?",
    answer:
      "Scientific notation is a way to write very large or very small numbers in the form a × 10ⁿ, where the coefficient is between 1 and 10.",
  },
  {
    question: "2. When should the exponent be positive or negative?",
    answer:
      "Use a positive exponent for numbers greater than 10 and a negative exponent for numbers between 0 and 1.",
  },
  {
    question: "3. Why must the coefficient be between 1 and 10?",
    answer:
      "This keeps scientific notation in a standard format, with only one non-zero digit before the decimal point.",
  },
  {
    question: "4. How does scientific notation show significant figures?",
    answer:
      "The digits in the coefficient represent the significant figures, making the precision of a number easier to identify.",
  },
];

export function SciFaqFold() {
const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-9 mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {sciFaqs.map((item, index) => {
            const isOpen = openIndex === index;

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
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-[#0a2b4b] sm:text-base">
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
                  <div className="border-t border-slate-100 bg-[#fbfdff] px-5 pb-5 pt-3.5 text-xs leading-relaxed text-[#607184] sm:text-sm">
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