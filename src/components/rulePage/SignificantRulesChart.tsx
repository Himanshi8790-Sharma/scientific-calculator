import React from "react";

const rules = [
  {
    no: "01",
    rule: "Non-zero digits",
    example: "456",
    explanation: "All non-zero digits are significant.",
    count: "3",
  },
  {
    no: "02",
    rule: "Captive zeros",
    example: "1005",
    explanation: "Zeros between non-zero digits are significant.",
    count: "4",
  },
  {
    no: "03",
    rule: "Leading zeros",
    example: "0.0045",
    explanation: "Zeros before the first non-zero digit are not significant.",
    count: "2",
  },
  {
    no: "04",
    rule: "Trailing decimal zeros",
    example: "12.300",
    explanation: "Zeros at the end of a decimal number are significant.",
    count: "5",
  },
  {
    no: "05",
    rule: "Trailing zeros in whole numbers",
    example: "1500",
    explanation: "Trailing zeros in whole numbers without a decimal point are ambiguous.",
    count: "Ambiguous",
  },
];

export function SignificantRulesChart() {
  return (
    <section className="bg-white px-4 pb-12 sm:px-6 ">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-[#eaf3fc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
            Quick Reference Chart
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl">
            Significant Figures Rules Chart
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base">
            Use this quick reference chart to understand how each rule
            determines the number of significant figures.
          </p>
        </div>

        {/* Chart */}
        <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-[0_8px_30px_rgba(16,46,80,0.06)]">

          {/* Table Header */}
          <div className="hidden grid-cols-12 gap-4 bg-[#0a2b4b] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid">
            <div className="col-span-1">No.</div>
            <div className="col-span-3">Rule</div>
            <div className="col-span-2">Example</div>
            <div className="col-span-4">Explanation</div>
            <div className="col-span-2">Result</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-[#e8eef4]">
            {rules.map((item) => (
              <div
                key={item.no}
                className="grid grid-cols-1 gap-3 px-5 py-5 transition-colors duration-200 hover:bg-[#f7faff] md:grid-cols-12 md:items-center md:gap-4 md:px-6"
              >
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf3fc] text-xs font-bold text-[#2472ae]">
                    {item.no}
                  </span>
                </div>

                {/* Rule */}
                <div className="md:col-span-3">
                  <p className="text-sm font-bold text-[#142c44]">
                    {item.rule}
                  </p>
                </div>

                {/* Example */}
                <div className="md:col-span-2">
                  <span className="font-mono text-xl font-bold tracking-wide text-[#2472ae]">
                    {item.example}
                  </span>
                </div>

                {/* Explanation */}
                <div className="md:col-span-4">
                  <p className="text-sm leading-6 text-[#607184]">
                    {item.explanation}
                  </p>
                </div>

                {/* Result */}
                <div className="md:col-span-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                      item.count === "Ambiguous"
                        ? "bg-[#fff3e6] text-[#d88727]"
                        : "bg-[#eaf8f1] text-[#159765]"
                    }`}
                  >
                    {item.count === "Ambiguous"
                      ? "Ambiguous"
                      : `${item.count} Significant Figures`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="mt-5 flex gap-3 rounded-xl border border-[#dce5ed] bg-[#f4f8fc] p-4">
          <span className="text-lg">💡</span>
          <p className="text-sm leading-6 text-[#607184]">
            <strong className="text-[#142c44]">Remember:</strong> When trailing
            zeros in whole numbers are ambiguous, scientific notation can
            clarify the intended precision.
          </p>
        </div>

      </div>
    </section>
  );
}