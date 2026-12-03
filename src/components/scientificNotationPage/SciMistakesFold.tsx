import React from "react";
import { AlertCircle, CheckCircle2, CircleX } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const mistakeCases = [
  {
    wrongTitle: "Incorrect coefficient",
    wrongExpr: "45 × 10³",
    correctTitle: "Correct format",
    correctExpr: "4.5 × 10⁴",
    note: "A valid coefficient must always be at least 1 and less than 10.",
  },
  {
    wrongTitle: "Incorrect exponent sign",
    wrongExpr: "0.003 = 3 × 10³",
    correctTitle: "Correct format",
    correctExpr: "0.003 = 3 × 10⁻³",
    note: "Small decimal numbers under 1 require a negative exponent.",
  },
  {
    wrongTitle: "Wrong exponent sign on decimal",
    wrongExpr: "0.0045 = 4.5 × 10³",
    correctTitle: "Correct form",
    correctExpr: "0.0045 = 4.5 × 10⁻³",
    note: "Shifting the decimal point 3 places right yields a −3 exponent.",
  },
];

export function SciMistakesFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Common Scientific Notation Mistakes to Avoid
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Avoid these common errors when converting numbers.
          </p>
        </div> */}
         <SectionHeading
                  badge="Mistakes to Avoid"
                  title=" Common Scientific Notation Mistakes to Avoid"
                  description="Avoid these common errors when converting numbers."
                />

        <div className="divide-y divide-[#e4ebf2] overflow-hidden rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] shadow-2xs">
          {mistakeCases.map((item) => (
            <div key={item.wrongExpr} className="p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-red-200 bg-[#fff5f5] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-600">
                    <CircleX size={16} />
                    <span>{item.wrongTitle}</span>
                  </div>
                  <p className="mt-2 font-mono text-lg sm:text-xl font-bold text-[#0a2b4b]">
                    {item.wrongExpr}
                  </p>
                </div>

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
              <p className="mt-2.5 text-xs text-[#607184]">{item.note}</p>
            </div>
          ))}

          {/* Remember Banner */}
          <div className="bg-[#fff9eb] px-5 py-4 sm:px-6">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="text-sm font-bold text-amber-900">Remember</p>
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
