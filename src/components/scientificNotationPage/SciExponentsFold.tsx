import React from "react";
import { SectionHeading } from "../common/SectionHeading";

export function SciExponentsFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Positive vs. Negative Exponents in Scientific Notation
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            The exponent tells you the direction in which the decimal point
            moves. Positive exponents represent large numbers, while negative
            exponents represent small decimal numbers.
          </p>
        </div> */}


        <SectionHeading
                          badge="Positive vs. Negative"
                          title=" Positive vs. Negative Exponents "
                          description="  The exponent tells you the direction in which the decimal point
            moves. Positive exponents represent large numbers, while negative
            exponents represent small decimal numbers."
                        />

        <div className="grid gap-5 md:grid-cols-2">
          {/* Positive */}
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                Positive Exponent
              </h3>
              <span className="rounded-full border border-emerald-200 bg-[#e2f9ea] px-3 py-0.5 text-xs font-semibold text-[#15803d]">
                Large Numbers
              </span>
            </div>

            <p className="mt-5 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              3 × 10³ = <span className="text-[#15803d]">3,000</span>
            </p>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
              Move the decimal point 3 places to the right to get the standard
              number.
            </p>
          </div>

          {/* Negative */}
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                Negative Exponent
              </h3>
              <span className="rounded-full border border-blue-200 bg-[#edf5fc] px-3 py-0.5 text-xs font-semibold text-[#174f84]">
                Small Numbers
              </span>
            </div>

            <p className="mt-5 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              4 × 10⁻³ = <span className="text-[#174f84]">0.004</span>
            </p>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
              Move the decimal point 3 places to the left to get the standard
              number.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
