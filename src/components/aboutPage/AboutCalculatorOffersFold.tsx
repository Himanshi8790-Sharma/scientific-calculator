import React from "react";
import { ArrowRight, Calculator, Divide, Hash, Sigma } from "lucide-react";
import type { Page } from "../../types";

interface AboutCalculatorOffersFoldProps {
  go: (p: Page) => void;
}

const features = [
  {
    icon: Hash,
    title: "Count Significant Figures",
    desc: "Identify meaningful digits in a number.",
    cta: "Try Calculator",
    target: "home" as Page,
  },
  {
    icon: Calculator,
    title: "Round Numbers",
    desc: "Round values to a selected number of significant figures.",
    cta: "Try Calculator",
    target: "calculator" as Page,
  },
  {
    icon: Divide,
    title: "Calculate Expressions",
    desc: "Work with supported mathematical operations.",
    cta: "Try Calculator",
    target: "calculator" as Page,
  },
  {
    icon: Sigma,
    title: "Scientific Notation",
    desc: "Understand numbers written using powers of ten.",
    cta: "Learn More",
    target: "examples" as Page,
  },
];

export function AboutCalculatorOffersFold({ go }: AboutCalculatorOffersFoldProps) {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            What You Can Do With Our Calculator
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Explore the main ways our calculator can help with significant figures.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                onClick={() => go(item.target)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    go(item.target);
                  }
                }}
                className="group cursor-pointer rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-blue-100 text-[#185891] transition-colors group-hover:bg-[#174f84] group-hover:text-white">
                  <LucideIcon size={18} />
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-sm text-[#607184]">
                  {item.desc}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2f75bd] group-hover:text-[#174f84]">
                  <span>{item.cta}</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
