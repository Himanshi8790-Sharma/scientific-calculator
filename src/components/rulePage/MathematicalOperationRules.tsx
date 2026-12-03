import React from "react";
import { Plus, Minus, X, Divide } from "lucide-react";

const operations = [
  {
    title: "Addition",
    icon: Plus,
    example: "12.1 + 1.72",
    result: "13.8",
    rule: "Decimal Places",
    description:
      "Round the final answer to the same number of decimal places as the number with the fewest decimal places.",
  },
  {
    title: "Subtraction",
    icon: Minus,
    example: "15.6 − 2.34",
    result: "13.3",
    rule: "Decimal Places",
    description:
      "The answer should have the same number of decimal places as the measurement with the fewest decimal places.",
  },
  {
    title: "Multiplication",
    icon: X,
    example: "2.5 × 3.42",
    result: "8.6",
    rule: "Significant Figures",
    description:
      "Round the result to the same number of significant figures as the factor with the fewest significant figures.",
  },
  {
    title: "Division",
    icon: Divide,
    example: "12.0 ÷ 4.0",
    result: "3.0",
    rule: "Significant Figures",
    description:
      "The result must contain the same number of significant figures as the value with the fewest significant figures.",
  },
];

export function MathematicalOperationRules() {
  return (
    <section className="bg-white px-4 py-6 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
         {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-[#eaf3fc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
            Calculation Guide
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl">
            Significant Figures Rules in Calculations
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base">
            Learn how significant figures work in addition, subtraction,
            multiplication, and division.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {operations.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#dce5ed] bg-white p-6 transition-all duration-300 hover:border-[#b8cde0] hover:shadow-[0_10px_30px_rgba(16,46,80,0.07)]"
              >
                {/* Card Header */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f5fa] text-[#2472ae]">
                    <Icon size={21} strokeWidth={2.2} />
                  </div>

                  <h3 className="text-lg font-bold text-[#142c44]">
                    {item.title}
                  </h3>

                  <span className="ml-auto text-xs font-semibold text-[#9aabba]">
                    0{index + 1}
                  </span>
                </div>

                {/* Calculation */}
                <div className="mt-6 rounded-xl bg-[#f5f8fc] p-4">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#8191a2]">
                    Example
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-lg font-semibold text-[#142c44]">
                      {item.example}
                    </span>

                    <span className="text-xl font-bold text-[#2472ae]">
                      = {item.result}
                    </span>
                  </div>
                </div>

                {/* Rule Badge */}
                <div className="mt-5">
                  <span className="inline-flex rounded-md border border-[#dce5ed] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#2472ae]">
                    {item.rule}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-[#607184]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
