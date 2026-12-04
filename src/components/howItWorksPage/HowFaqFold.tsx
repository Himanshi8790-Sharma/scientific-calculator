import React, { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

const howFaqs = [
  {
    question: "How does the calculator handle trailing zeros like 1200 vs 1200.0?",
    answer:
      "Without a decimal point, trailing zeros in whole numbers like 1200 are treated as placeholders (2 significant figures). When an explicit decimal point is present, such as 1200.0, all trailing zeros after the first non-zero digit are counted (5 significant figures).",
  },
  {
    question: "How do you prevent floating-point rounding errors?",
    answer:
      "Instead of converting inputs immediately with binary floating-point rounding, our engine inspects digit arrays directly and performs exact string-based Half-Up carry propagation.",
  },
  {
    question: "Why does the Round tab update automatically when I type a number?",
    answer:
      "When you enter a number, our analyzer automatically counts its significant figures and pre-fills the precision field in both Round and Scientific Notation modes—and you can still override it with any custom integer.",
  },
  {
    question: "What rounding convention does SigFigLab follow?",
    answer:
      "We follow the standard STEM school and textbook Half-Up convention: if the decision digit immediately following the last kept digit is 5 or greater, we round up; otherwise, the kept digit remains unchanged.",
  },
  {
    question: "Does the calculator store or transmit my numbers?",
    answer:
      "No. Everything executes locally in JavaScript inside your browser. Zero measurements or calculation logs are sent to any server.",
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
