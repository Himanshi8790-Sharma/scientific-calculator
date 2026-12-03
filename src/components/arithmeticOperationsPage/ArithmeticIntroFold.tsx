import React from "react";
import { Divide, Minus, Plus, X } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const operationCards = [
  {
    icon: Plus,
    title: "Addition",
    rule: "Least decimal places",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    icon: Minus,
    title: "Subtraction",
    rule: "Least decimal places",
    accent: "bg-blue-50 text-[#174f84] border-blue-200",
  },
  {
    icon: X,
    title: "Multiplication",
    rule: "Fewest significant figures",
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    icon: Divide,
    title: "Division",
    rule: "Fewest significant figures",
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

export function ArithmeticIntroFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            What Are Arithmetic Operations with Significant Figures?
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#607184]">
            Arithmetic operations with significant figures are calculations where
            the final answer must reflect the precision of the numbers used.
            The rounding rule depends on the type of operation.
          </p>
        </div> */}

         <SectionHeading
                  badge=" Arithmetic Operations"
                  title="What Are Arithmetic Operations with Significant Figures?"
                  description="Arithmetic operations with significant figures are calculations where
            the final answer must reflect the precision of the numbers used.
            The rounding rule depends on the type of operation.."
                />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {operationCards.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div
                  className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                >
                  <LucideIcon size={20} />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-[#0a2b4b]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#607184]">
                  {item.rule}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
