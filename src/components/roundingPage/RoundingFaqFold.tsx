import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const roundingFaqs = [
  {
    question: "1. How to round to 3 significant figures?",
    answer:
      "Measure the first three digits, then take a further measurement of the fourth digit. If it is 5 or higher, round up the last number that was retained. Otherwise, leave it unchanged. For example, 8.746 becomes 8.75.",
  },
  {
    question: "2. Are leading zeros significant figures?",
    answer:
      "Zeros to the left of the first non-zero digit are NOT significant. For instance, the following numbers have three significant figures: 0.00482.",
  },
  {
    question:
      "3. What is the difference between significant figures and decimal places?",
    answer:
      "Significant figures count digits that are meaningful in a number and decimal places count digits after the decimal point. For instance, 8.456 rounded to 2 significant figures is 8.5, but the same number rounded to 2 decimal places is 8.46.",
  },
  {
    question: "4. Do I need to round numbers in between calculations?",
    answer:
      "It is preferable to retain additional digits in intermediate calculations, and only round to the desired degree of accuracy in the final step. This will minimize rounding error and accuracy.",
  },
];

export function RoundingFaqFold() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-4xl">
        <div className="mb-9 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {roundingFaqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-blue-300 bg-white shadow-sm ring-1 ring-blue-100"
                    : "border-[#dce5ed] bg-[#f8fbfe] hover:border-blue-200"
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
                        : "border-blue-200 bg-white text-[#174f84]"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-white px-5 pb-5 pt-3.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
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
