import React from "react";
import { SectionHeading } from "../common/SectionHeading";

const conversions = [
  {
    label: "Example 1: Positive Exponent",
    sci: "2.5 × 10³",
    standard: "= 2,500",
    hint: "Move the decimal 3 places right.",
  },
  {
    label: "Example 2: Negative Exponent",
    sci: "6.2 × 10⁻²",
    standard: "= 0.062",
    hint: "Move the decimal 2 places left.",
  },
];

export function SciToStandardFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How to Convert Scientific Notation to Standard Form
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Converting scientific notation back to standard form means moving
            the decimal point according to the exponent.
          </p>
        </div> */}

        <SectionHeading
          badge="Convert Scientific Notation"
          title="How to Convert Scientific Notation to Standard Form"
          description=" Converting scientific notation back to standard form means moving
            the decimal point according to the exponent."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {conversions.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs"
            >
              <p className="text-sm font-bold text-[#102e50]">{item.label}</p>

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
