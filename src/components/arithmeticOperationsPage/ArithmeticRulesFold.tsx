import React from "react";
import { Info } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

export function ArithmeticRulesFold() {
  return (
    <section id="arithmetic-rules" className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Rules for Arithmetic Operations with Significant Figures
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Different arithmetic operations follow different rounding rules. Use
            this quick comparison to understand which rule applies.
          </p>
        </div> */}

          <SectionHeading
                          badge="Rules for Arithmetic Operations "
                          title="Rules for Arithmetic Operations with Significant Figures"
                          description=" Different arithmetic operations follow different rounding rules. Use
            this quick comparison to understand which rule applies."
                        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-white p-6 sm:p-7 shadow-2xs">
            <div>
              <h3 className="text-lg font-bold text-[#0a2b4b]">
                Addition and Subtraction
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                Round the final answer to the same number of decimal places as
                the value with the fewest decimal places.
              </p>
            </div>
            <p className="mt-5 font-semibold text-base sm:text-lg text-[#15803d]">
              Least Decimal Places
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-white p-6 sm:p-7 shadow-2xs">
            <div>
              <h3 className="text-lg font-bold text-[#0a2b4b]">
                Multiplication and Division
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                Round the final answer to the same number of significant figures
                as the value with the fewest significant figures.
              </p>
            </div>
            <p className="mt-5 font-semibold text-base sm:text-lg text-[#174f84]">
              Fewest Significant Figures
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-white px-5 py-3.5 text-xs sm:text-sm text-[#315b83] shadow-2xs">
          <Info size={16} className="mt-0.5 shrink-0 text-[#2f75bd]" />
          <p>
            Remember: decimal places and significant figures are not the same.
          </p>
        </div>
      </div>
    </section>
  );
}
