import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const roundingFaqs = [
  {
    question: "1. What is significant figures rounding?",
    answer:
      "It is the process of simplifying a number while retaining a specified number of meaningful digits.",
  },
  {
    question: "2. How do you round to 3 significant figures?",
    answer:
      "Keep the first three significant digits and check the next digit to decide whether to round up or down.",
  },
  {
    question: "3. Does 5 round up or down?",
    answer: "In the common school convention, 5 rounds up.",
  },
  {
    question: "4. Are leading zeros significant?",
    answer: "No, zeros before the first non-zero digit are not significant.",
  },
  {
    question: "5. What is 4567 rounded to 2 significant figures?",
    answer:
      "It is 4600, or 4.6 × 10³ to show two significant figures clearly.",
  },
  {
    question:
      "6. What is the difference between significant figures and decimal places?",
    answer:
      "Significant figures count meaningful digits, while decimal places count digits after the decimal point.",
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
