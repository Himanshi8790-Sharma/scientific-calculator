import React from "react";

const basicRules = [
  {
    number: "01",
    title: "Non-zero digits",
    example: "7284",
    description: "Every digit from 1 to 9 is counted, wherever it sits.",
    result: "4 Significant Figures",
    color: "blue",
    bg: "bg-[#eef6ff]",
    badge: "bg-[#dceeff] text-[#2472bd]",
    text: "text-[#2869b5]",
  },
  {
    number: "02",
    title: "Captive zeros",
    example: "20.08",
    description: "A zero trapped between two non-zero digits is counted.",
    result: "4 Significant Figures",
    color: "green",
    bg: "bg-[#eafbf3]",
    badge: "bg-[#d4f5e4] text-[#159765]",
    text: "text-[#159765]",
  },
  {
    number: "03",
    title: "Leading zeros",
    example: "0.00093",
    description: "Zeros that sit in front of the first non-zero digit are ignored.",
    result: "2 Significant Figures",
    color: "orange",
    bg: "bg-[#fff7e9]",
    badge: "bg-[#ffe8d3] text-[#e58b32]",
    text: "text-[#d88727]",
  },
  {
    number: "04",
    title: "Trailing decimal zeros",
    example: "5.2000",
    description: "Zeros at the end of a number with a decimal point show measured precision.",
    result: "5 Significant Figures",
    bg: "bg-[#f4f0ff]",
    badge: "bg-[#e8ddff] text-[#8960d8]",
    text: "text-[#8055d5]",
  },
  {
    number: "05",
    title: "Trailing zeros in whole numbers",
    example: "7400",
    description:
      "With no decimal point, it is not clear if the zeros were measured or are just filling space. Write 7.4 × 10³ for 2 figures or 7.400 × 10³ for 4 figures.",
    result: "",
    bg: "bg-[#fff0f1]",
    badge: "bg-[#ffe0e3] text-[#e45c70]",
    text: "text-[#d83f5b]",
  },
];

export function BasicRules() {
  return (
<section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-6xl">



           {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-[#eaf3fc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2472ae]">
             THE FIVE RULES
          </span>

          <h2 className="text-2xl font-bold tracking-tight text-[#142c44] sm:text-3xl">
           5 Core Rules for Significant Figures
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base">
            These rules for significant figures allow you to determine which digits in a measurement are significant, and which are not.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          {basicRules.map((rule, index) => (
            <div
              key={rule.number}
              className={`group relative overflow-hidden rounded-2xl border border-white/30 ${rule.bg} p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 ${
                index === 4 ? "sm:col-span-2" : ""
              }`}
            >
              {/* Rule Number */}
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide ${rule.badge}`}
                >
                  RULE {rule.number}
                </span>

                <span className="text-sm font-semibold text-slate-400/60">
                  0{index + 1}
                </span>
              </div>

              {/* Rule Title */}
              <h3 className="mb-3 text-lg font-bold text-[#142c44] sm:text-xl">
                {rule.title}
              </h3>

              {/* Example */}
              <div
                className={`mb-3 text-3xl font-bold tracking-tight ${rule.text}`}
              >
                {rule.example}
              </div>

              {/* Description */}
              <p className="text-sm leading-6 text-[#607184]">
                {rule.description}
              </p>

              {/* Result */}
              {rule.result && (
                <p className={`mt-2 text-sm font-bold ${rule.text}`}>
                  {rule.result}
                </p>
              )}

              {/* Bottom Accent */}
              <div
                className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-300 group-hover:w-full ${rule.text.replace(
                  "text-",
                  "bg-"
                )}`}
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}