import React from "react";
import { Plus, Minus, X, Divide } from "lucide-react";

const operations = [
  {
    title: "Addition",
    icon: Plus,
    example: "8.4 + 0.256 + 3.12",
    result: "11.8",
    rule: "Decimal Places",
    description:
      "The significant figures rule for addition is simple: add normally, then round to match the number with the fewest decimal places (here, 8.4 has one).",
  },
  {
    title: "Subtraction",
    icon: Minus,
    example: "52.37 − 8.9",
    result: "43.5",
    rule: "Decimal Places",
    description:
      "The significant figures addition rules apply to subtraction too. Your answer cannot show more decimals than the least precise value.",
  },
  {
    title: "Multiplication",
    icon: X,
    example: "4.6 × 2.318",
    result: "11",
    rule: "Significant Figures",
    description:
      "Under the significant figures rules for multiplication, count the sig figs in each factor and round to the smallest count (4.6 has two).",
  },
  {
    title: "Division",
    icon: Divide,
    example: "9.80 ÷ 2.5",
    result: "3.9",
    rule: "Significant Figures",
    description:
      "Division follows the same idea: the result has as many sig figs as the value with the fewest.",
  },
];

export function MathematicalOperationRules() {
  return (
    <section className="bg-white px-4 py-6 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
         {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-[#eaf3fc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
            MATH WITH SIG FIGS
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl">
            Significant Figures Rules for Calculations
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base">
            Addition and subtraction work one way; multiplication and division
            work another. Here is the quick version of both sets.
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
