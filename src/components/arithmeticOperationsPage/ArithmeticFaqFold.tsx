import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const arithmeticFaqs = [
  {
    question: "1. Why do addition and subtraction use decimal places instead of significant figures?",
    answer:
      "When aligning numbers by place value in addition or subtraction, the least precise decimal position determines where experimental uncertainty begins—regardless of how many digits appear to the left.",
  },
  {
    question: "2. How do multiplication and division determine significant figures?",
    answer:
      "Count the significant figures in each operand. The rounded answer must carry the same total number of significant figures as the factor with the fewest significant figures.",
  },
  {
    question: "3. Should I round after every step in a multi-step calculation?",
    answer:
      "No. Always retain extra guard digits during intermediate steps and apply significant-figure rounding only to the final reported answer.",
  },
  {
    question: "4. Do exact numbers like 2 or 100 cm/m affect the rounding limit?",
    answer:
      "No. Counted items and exact defined conversion factors are treated as having infinite significant figures, so only measured quantities limit precision.",
  },
];

export function ArithmeticFaqFold() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {arithmeticFaqs.map((item, index) => {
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
