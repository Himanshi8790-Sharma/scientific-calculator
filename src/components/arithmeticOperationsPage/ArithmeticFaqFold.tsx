import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const arithmeticFaqs = [
  {
    question: "1. What are the four basic arithmetic operations?",
    answer:
      "The four fundamental arithmetic skills are addition, subtraction, multiplication and division. They assist us in solving day-to-day mathematical problems and calculations.",
  },
  {
    question: "2. What is the difference between addition and subtraction?",
    answer:
      "Addition is the process of finding the total of two or more numbers, while subtraction is finding the difference between two numbers.",
  },
  {
    question: "3. What is the difference between multiplication and division?",
    answer:
      "Multiplication is the process of determining the sum of like groups, while division is the process of determining the number of parts or groups in a number. For example, 6 × 4 = 24, whereas 24 ÷ 4 = 6.",
  },
  {
    question: "4. How is an arithmetic calculator useful in doing calculations?",
    answer:
      "The Arithmetic Calculator assists you in adding, subtracting, multiplying and dividing quickly. It saves the time and effort of manual calculations and simplifies daily computations.",
  },
];

export function ArithmeticFaqFold() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Info size={13} />
            Common Questions
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {arithmeticFaqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border transition-all duration-200 sm:rounded-2xl ${
                  isOpen
                    ? "border-blue-300 bg-white shadow-sm ring-1 ring-blue-100"
                    : "border-[#dce5ed] bg-white hover:border-blue-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:gap-4 sm:p-5"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold leading-relaxed text-[#0a2b4b] sm:text-base">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#174f84] bg-[#174f84] text-white"
                        : "border-blue-200 bg-[#f8fbfe] text-[#174f84]"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-[#fbfdff] px-4 pb-4 pt-3.5 text-xs leading-relaxed text-[#607184] sm:px-5 sm:pb-5 sm:text-sm">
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