import React from "react";
import { ArrowRight, BookOpen, Calculator, Divide, Sigma, Target } from "lucide-react";
import type { Page } from "../../types";

interface AboutResourcesFoldProps {
  go: (p: Page) => void;
}

const resources = [
  {
    icon: BookOpen,
    title: "Understanding Significant Digits",
    desc: "Explore what significant figures mean and understand the significance of digits in a number.",
    cta: "Explore Guide",
    target: "rules" as Page,
  },
  {
    icon: Calculator,
    title: "Rules for Mathematical Operations",
    desc: "Understand how significant figures are used in addition, subtraction, multiplication and division.",
    cta: "Learn the Rules",
    target: "examples" as Page,
  },
  {
    icon: Divide,
    title: "Mastering Number Approximation",
    desc: "Learn rounding methods and how to approximate values to the appropriate degree of accuracy.",
    cta: "Read Guide",
    target: "significant-figures-rounding" as Page,
  },
  {
    icon: Sigma,
    title: "Working with Scientific Values",
    desc: "Become familiar with scientific notation and working with very large and very small numbers.",
    cta: "Explore More",
    target: "scientific-notation" as Page,
  },
];

export function AboutResourcesFold({ go }: AboutResourcesFoldProps) {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm">
            <Target size={14} />
            Learning Hub
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-5xl">
            Discover New Ways to Master Numerical Precision
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base">
            Develop significant figures skills using engaging resources,
            clear explanations and step-by-step guides.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {resources.map((item, index) => {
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
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#185891] transition-colors group-hover:bg-[#174f84] group-hover:text-white">
                  <LucideIcon size={18} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#0a2b4b] sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#607184] sm:text-sm">
                  {item.desc}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2f75bd] group-hover:text-[#174f84] sm:text-sm">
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