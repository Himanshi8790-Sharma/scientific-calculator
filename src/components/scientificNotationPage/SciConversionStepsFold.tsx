import React from "react";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const steps = [
  {
    step: "Step 1: Write the Number",
    desc: "Start with the original number, such as 56,000.",
    badge: "56,000.",
    accent: "bg-[#f4f8fc] text-[#0a2b4b] border-[#dce5ed]",
  },
  {
    step: "Step 2: Move the Decimal Point",
    desc: "Place the decimal after the first non-zero digit to get 5.6.",
    badge: "5.6000",
    accent: "bg-[#edf5fc] text-[#174f84] border-blue-200",
  },
  {
    step: "Step 3: Count the Places",
    desc: "The decimal point moves 4 places to the left.",
    badge: "4 places left",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
    hasLeftArrow: true,
  },
];

export function SciConversionStepsFold() {
  return (
    <section id="sci-steps" className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How to Write Numbers in Scientific Notation
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Follow these four simple steps to convert any suitable number into
            scientific notation.
          </p>
        </div> */}


        <SectionHeading
                  badge="Write Numbers in Scientific Notation"
                  title="How to Write Numbers in Scientific Notation"
                  description=" Follow these four simple steps to convert any suitable number into
            scientific notation."
                />

        <div className="space-y-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-5 sm:p-6 shadow-2xs"
            >
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                  {item.step}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#607184]">
                  {item.desc}
                </p>
              </div>

              <div
                className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 font-mono text-base sm:text-lg font-bold ${item.accent}`}
              >
                {item.hasLeftArrow && <ArrowLeft size={15} />}
                <span>{item.badge}</span>
              </div>
            </div>
          ))}

          {/* Step 4 Final Result Banner */}
          <div className="rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-6 shadow-2xs">
            <h3 className="text-base sm:text-lg font-bold text-[#166534]">
              Step 4: Write the Final Answer
            </h3>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
              56,000 = 5.6 × 10⁴
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#166534]">
              The exponent is positive because the original number is greater
              than 10.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
