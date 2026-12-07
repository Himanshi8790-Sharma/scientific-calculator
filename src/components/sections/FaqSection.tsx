import React, { useState } from "react";
import { Icon } from "../common/Icons";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  items?: FaqItem[];
}

const faqData: FaqItem[] = [
  {
    question: "How many significant figures are in 0.008030?",
    answer:
      "There are 4 significant figures. Leading zeros are not significant, but zeros between non-zero digits and trailing zeros after a decimal point are significant. In 0.008030, the digits 8, 0, 3, and the final 0 count. Paste the number into our Sig Fig Calculator to see each significant digit highlighted.",
  },
  {
    question: "Do trailing zeros count as significant?",
    answer:
      "It depends on how the number is written. In 2,500, the trailing zeros can be ambiguous because there is no decimal point. Writing the number as 2.5 × 10³ clearly indicates 2 significant figures. Decimal notation can also make the intended precision clear.",
  },
  {
    question: "How do I round to a set number of significant figures?",
    answer:
      "Keep the number of significant digits you want and check the next digit. If the next digit is 5 or greater, round up the last retained digit. If it is less than 5, leave the retained digit unchanged. Our Round tab does this automatically and displays the rounded answer.",
  },
  {
    question: "What are exact numbers?",
    answer:
      "Exact numbers come from counting or defined measurements, such as 12 eggs in a dozen or 100 centimetres in a metre. They have unlimited significant figures and do not limit the precision of a calculation.",
  },
];

export function FaqSection({
  badge = "COMMON QUESTIONS",
  title = "Frequently Asked Questions",
  subtitle = "Quick answers to common questions about significant figures and measurement precision.",
  items = faqData,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#f4f8fc] py-10 sm:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow mx-auto mb-2.5">
            <Icon name="info" size={12} />
            <span>{badge}</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-10 space-y-3.5">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-blue-300/90 bg-white shadow-sm ring-1 ring-blue-100"
                    : "border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left transition-colors sm:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span
                    className={`text-sm font-bold transition-colors sm:text-base ${
                      isOpen
                        ? "text-[#174f84]"
                        : "text-[#0a2b4b] group-hover:text-[#174f84]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-all duration-200 sm:h-9 sm:w-9 ${
                      isOpen
                        ? "rotate-180 border-[#174f84] bg-[#174f84] text-white shadow-blue-900/20"
                        : "border-blue-200 bg-[#edf5fc] text-[#174f84] group-hover:border-blue-300 group-hover:bg-[#d9ebff]"
                    }`}
                  >
                    <Icon name="down" size={16} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="border-t border-slate-100 bg-[#fbfdff] px-5 pb-5 pt-3.5 text-xs leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-sm"
                  >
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
