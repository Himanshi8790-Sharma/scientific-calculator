import React from "react";
import { SectionHeading } from "../common/SectionHeading";

const conversions = [
  {
    label: "Example 1: Positive Exponent",
    sci: "3.4 × 10⁴",
    standard: "= 34,000",
    hint: "Move the decimal 4 places right.",
  },
  {
    label: "Example 2: Negative Exponent",
    sci: "7.5 × 10⁻³",
    standard: "= 0.0075",
    hint: "Move the decimal 3 places left.",
  },
];

export function SciToStandardFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Convert Scientific Notation"
          title="How to Convert Scientific Notation to Standard Form"
          description="Translate scientific notation to ordinary numbers and vice versa, using the exponent."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {conversions.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs"
            >
              <p className="text-sm font-bold text-[#102e50]">
                {item.label}
              </p>

              <p className="mt-4 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
                {item.sci}
              </p>

              <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                {item.standard}
              </p>

              <p className="mt-3 text-xs sm:text-sm text-[#607184]">
                {item.hint}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}