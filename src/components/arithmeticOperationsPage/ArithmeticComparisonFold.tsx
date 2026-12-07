import React from "react";
import { Lightbulb } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const rows = [
  { feature: "Rule", addition: "Decimal places", multiplication: "Significant figures" },
  { feature: "Check", addition: "Fewest decimal places", multiplication: "Fewest sig figs" },
  { feature: "Example", addition: "12.11 + 18.0", multiplication: "4.56 × 1.4" },
  { feature: "Answer", addition: "30.1", multiplication: "6.4" },
];

export function ArithmeticComparisonFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Addition vs. Multiplication: What&apos;s the Difference?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Although both operations use significant figures, their rounding
            rules are different.
          </p>
        </div> */}

        <SectionHeading
  badge="Addition vs. Multiplication Difference"
  title="Addition vs. Multiplication: What&apos;s the Difference?"
  description="Both operations are significant figure rules but rounding is different. Review the key rules and examples below, to see how each operation works."
/>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#dce5ed] bg-white shadow-2xs">
          <table className="w-full min-w-[480px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e4ebf2] bg-[#f4f8fc] text-xs font-bold uppercase tracking-wider text-[#102e50]">
                <th className="px-5 py-3.5">Feature</th>
                <th className="px-5 py-3.5">Addition</th>
                <th className="px-5 py-3.5">Multiplication</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {rows.map((row) => (
                <tr key={row.feature} className="hover:bg-[#f8fbfe] transition">
                  <td className="px-5 py-3.5 font-semibold text-[#102e50]">
                    {row.feature}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[#15803d] font-medium">
                    {row.addition}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[#174f84] font-medium">
                    {row.multiplication}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Tip */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-5">
          <Lightbulb size={18} className="mt-0.5 shrink-0 text-[#15803d]" />
          <div>
            <p className="text-sm font-bold text-[#166534]">Quick Tip</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#166534]">
              Addition and subtraction depend on decimal places. Multiplication
              and division depend on significant figures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
