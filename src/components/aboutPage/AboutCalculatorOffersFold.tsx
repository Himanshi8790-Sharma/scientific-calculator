import React from "react";
import {
  ArrowUpRight,
  Calculator,
  Divide,
  Hash,
  Sigma,
  CheckCircle2,
} from "lucide-react";
import type { Page } from "../../types";

interface AboutCalculatorOffersFoldProps {
  go: (p: Page) => void;
}

const features = [
  {
    number: "01",
    icon: Hash,
    title: "Identify Significant Digits",
    desc: "Determine the number of significant digits in any value and identify which of its digits are significant.",
    cta: "Explore Tool",
    target: "home" as Page,
  },
  {
    number: "02",
    icon: Calculator,
    title: "Number Rounding Tool",
    desc: "Round numerical values to a desired number of decimal places or significant figures with greater clarity.",
    cta: "Explore Tool",
    target: "calculator" as Page,
  },
  {
    number: "03",
    icon: Divide,
    title: "Mathematical Operations",
    desc: "Use addition, subtraction, multiplication and division while following significant figure rules.",
    cta: "Try Calculator",
    target: "calculator" as Page,
  },
  {
    number: "04",
    icon: Sigma,
    title: "Scientific Number Converter",
    desc: "Use scientific notation to represent very large and very small numbers.",
    cta: "Learn More",
    target: "examples" as Page,
  },
];

export function AboutCalculatorOffersFold({
  go,
}: AboutCalculatorOffersFoldProps) {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#edf5fc] opacity-70 blur-3xl sm:h-80 sm:w-80" />

      <div className="relative mx-auto max-w-6xl">

        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 xl:gap-16">

          {/* Left Introduction */}
          <div className="min-w-0 lg:sticky lg:top-28">

            {/* Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-[#f8fbfe] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#185891] sm:px-4 sm:text-xs">
              <Calculator size={15} />
              OUR TOOLS
            </div>

            {/* Heading */}
            <h2 className="mt-5 max-w-lg text-[28px] font-bold leading-[1.2] tracking-tight text-[#0a2b4b] sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px]">
              Smart Tools for 
              <span className="mt-1 block text-[#2f75bd]">
                Accurate Calculations
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-md text-[13px] leading-7 text-[#607184] sm:text-sm sm:leading-8 lg:text-base">
              Need to know how to count significant figures, streamline numerical calculations or handle scientific notation? SigFigLab has the tools you need to simplify and make any calculation easier to understand.
            </p>

            {/* Highlight */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f8fbfe]">

              <div className="flex items-center gap-3 border-b border-[#dce5ed] p-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#185891] shadow-sm sm:h-11 sm:w-11">
                  <CheckCircle2 size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0a2b4b] sm:text-base">
                   Easy Tools & Clear Results
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#607184]">
                    Designed for everyday learning.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-xs leading-6 text-[#607184] sm:text-sm sm:leading-7">
                 Developed to provide ease of understanding for numerical precision. Practice safe and confident calculation with significant figures, getting accurate answers and following simple explanations, as well as exploring useful features in the calculator to help you work with significant figures.
                </p>
              </div>
            </div>

            {/* Small Note */}
            <div className="mt-6 flex items-start gap-2 text-xs leading-6 text-[#607184] sm:items-center sm:text-sm">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2f75bd] sm:mt-0" />
              <span>
                The essential tools for smarter numerical calculations are:
              </span>
            </div>
          </div>

          {/* Right Feature Items */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

            {features.map((item) => {
              const LucideIcon = item.icon;

              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => go(item.target)}
                  className="group relative flex min-h-[230px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dce5ed] bg-white p-5 text-left shadow-[0_4px_16px_rgba(16,46,80,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8d4ec] hover:shadow-[0_14px_30px_rgba(16,46,80,0.08)] sm:min-h-[250px] sm:p-6 lg:min-h-[260px]"
                >

                  {/* Top */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891] transition-all duration-300 group-hover:bg-[#185891] group-hover:text-white sm:h-12 sm:w-12">
                      <LucideIcon size={22} strokeWidth={1.8} />
                    </div>

                    <span className="text-2xl font-bold tracking-tight text-[#e3edf6] transition-colors duration-300 group-hover:text-[#b8d4ec] sm:text-3xl">
                      {item.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="mt-5 flex-1 sm:mt-6">
                    <h3 className="text-base font-bold leading-snug text-[#0a2b4b] transition-colors group-hover:text-[#185891] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#607184] sm:text-sm sm:leading-7">
                      {item.desc}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#edf1f5] pt-4">
                    <span className="text-xs font-bold text-[#185891] sm:text-sm">
                      {item.cta}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f6fb] text-[#185891] transition-all duration-300 group-hover:bg-[#185891] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  {/* Bottom Accent */}
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#2f75bd] transition-all duration-500 group-hover:w-full" />

                </button>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}