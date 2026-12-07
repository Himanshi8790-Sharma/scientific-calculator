import React from "react";
import { AlertCircle, CheckCircle2, CircleX } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const mistakeCases = [
  {
    wrongTitle: "Incorrect Format",
    wrongExpr: "32 × 10⁴",
    correctTitle: "Correct Format",
    correctExpr: "3.2 × 10⁵",
    note: "A coefficient must always be at least 1 and less than 10.",
  },
  {
    wrongTitle: "Incorrect Format",
    wrongExpr: "0.006 = 6 × 10³",
    correctTitle: "Correct Format",
    correctExpr: "0.006 = 6 × 10⁻³",
    note: "Small numbers less than 1 require a negative exponent.",
  },
  {
    wrongTitle: "Incorrect Format",
    wrongExpr: "0.00072 = 7.2 × 10⁻³",
    correctTitle: "Correct Format",
    correctExpr: "0.00072 = 7.2 × 10⁻⁴",
    note: "Count the decimal places carefully to determine the correct exponent.",
  },
];

export function SciMistakesFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          badge="Mistakes to Avoid"
          title="Common Scientific Notation Errors"
          description="Here are some common mistakes to avoid when working with converting numbers to scientific notation."
        />

        <div className="divide-y divide-[#e4ebf2] overflow-hidden rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] shadow-2xs">
          {mistakeCases.map((item, index) => (
            <div key={item.wrongExpr} className="p-5 sm:p-6">
              <h3 className="mb-4 text-base font-bold text-[#0a2b4b]">
                {String(index + 1).padStart(2, "0")}.{" "}
                {[
                  "Incorrect Coefficient",
                  "Incorrect Exponent Sign",
                  "Wrong Decimal Movement",
                ][index]}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Incorrect Format */}
                <div className="rounded-2xl border border-red-200 bg-[#fff5f5] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-600">
                    <CircleX size={16} />
                    <span>{item.wrongTitle}</span>
                  </div>

                  <p className="mt-2 font-mono text-lg sm:text-xl font-bold text-[#0a2b4b]">
                    {item.wrongExpr}
                  </p>
                </div>

                {/* Correct Format */}
                <div className="rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#15803d]">
                    <CheckCircle2 size={16} />
                    <span>{item.correctTitle}</span>
                  </div>

                  <p className="mt-2 font-mono text-lg sm:text-xl font-bold text-[#15803d]">
                    {item.correctExpr}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
                {item.note}
              </p>
            </div>
          ))}

          {/* Remember Banner - Unchanged */}
          <div className="bg-[#fff9eb] px-5 py-4 sm:px-6">
            <div className="flex items-start gap-2.5">
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>
                <p className="text-sm font-bold text-amber-900">
                  Remember
                </p>

                <p className="mt-0.5 text-xs sm:text-sm text-amber-800">
                  The coefficient must always be at least 1 and less than 10.
                  Always check the exponent sign and count the decimal movement
                  carefully.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}