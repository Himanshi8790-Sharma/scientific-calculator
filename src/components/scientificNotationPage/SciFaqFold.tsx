import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const sciFaqs = [
  {
    question: "1. What is scientific notation?",
    answer:
      "Scientific notation writes numbers as a × 10ⁿ, where the coefficient a satisfies 1 ≤ |a| < 10 and n is an integer exponent.",
  },
  {
    question: "2. When should the exponent be positive or negative?",
    answer:
      "Use a positive exponent when the original number is 10 or greater (decimal moved left), and a negative exponent when the original number is between 0 and 1 (decimal moved right).",
  },
  {
    question: "3. Why must the coefficient be between 1 and 10?",
    answer:
      "Standard normalized scientific notation keeps exactly one non-zero digit to the left of the decimal point so every value has a unique, consistent form.",
  },
  {
    question: "4. How does scientific notation show significant figures?",
    answer:
      "Every digit written in the coefficient a is significant. For instance, 4.50 × 10³ unambiguously shows 3 significant figures, whereas 4500 does not.",
  },
];

export function SciFaqFold() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-4xl">
        <div className="mb-9 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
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
