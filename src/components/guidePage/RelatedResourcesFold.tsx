import React from "react";
import { ArrowRight, BookOpen, Calculator, Sigma, Braces } from "lucide-react";
import type { Page } from "../../types";

interface RelatedResourcesFoldProps {
  go: (p: Page) => void;
}

const resources = [
  {
    icon: BookOpen,
    title: "Significant Figures Rules",
    description: "Understand the rules for identifying significant digits.",
    cta: "Read Rules",
    target: "rules" as Page,
  },
  {
    icon: Calculator,
    title: "Significant Figures Rounding",
    description: "Learn how to round numbers accurately.",
    cta: "Learn Rounding",
    target: "significant-figures-rounding" as Page,
  },
  {
    icon: Sigma,
    title: "Scientific Notation",
    description: "Explore scientific notation and number conversion.",
    cta: "Explore Guide",
    target: "scientific-notation" as Page,
  },
  {
    icon: Braces,
    title: "Arithmetic Operations",
    description: "Understand significant figures in calculations.",
    cta: "Explore Operations",
    target: "arithmetic-operations" as Page,
  },
];

export function RelatedResourcesFold({ go }: RelatedResourcesFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Related Learning Resources
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Continue building confidence with our rules, guides, and calculation tools.
          </p>
        </div>

        {/* 2x2 Cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {resources.map((item) => {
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
                className="group cursor-pointer rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891] transition-colors group-hover:bg-[#174f84] group-hover:text-white">
                  <LucideIcon size={18} />
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-sm text-[#607184]">
                  {item.description}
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
