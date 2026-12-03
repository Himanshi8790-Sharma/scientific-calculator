import React from "react";
import { Calculator, Divide, Hash, Sigma } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const numberTypes = [
  {
    icon: Hash,
    title: "Whole Numbers",
    original: "45678",
    precision: "3 significant figures",
    result: "45700",
  },
  {
    icon: Calculator,
    title: "Decimals",
    original: "12.678",
    precision: "3 significant figures",
    result: "12.7",
  },
  {
    icon: Divide,
    title: "Leading Zeros",
    original: "0.003456",
    precision: "2 significant figures",
    result: "0.0035",
  },
  {
    icon: Sigma,
    title: "Scientific Notation",
    original: "4.567 × 10⁵",
    precision: "3 significant figures",
    result: "4.57 × 10⁵",
  },
];

export function RoundingNumberTypesFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-9 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Rounding Different Types of Numbers
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Apply the same significant-digit principles across integers,
            decimals, small measurements, and scientific notation.
          </p>
        </div> */}
        <SectionHeading
  badge="Different Types of number"
  title="Rounding Different Types of Numbers"
  description="Apply the same significant-digit principles across integers,
            decimals, small measurements, and scientific notation."
/>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {numberTypes.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#185891]">
                    <LucideIcon size={18} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#0a2b4b]">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-mono text-lg font-bold text-[#102e50]">
                    {item.original}
                  </p>
                  <p className="mt-0.5 text-xs text-[#607184]">
                    {item.precision}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#e4ebf2] pt-3">
                  <span className="font-mono text-lg font-bold text-[#15803d]">
                    {item.result}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
