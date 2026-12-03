import React from "react";
import { ArrowRight, BookOpen, Calculator, Divide, Sigma, Target } from "lucide-react";
import type { Page } from "../../types";

interface AboutResourcesFoldProps {
  go: (p: Page) => void;
}

const resources = [
  {
    icon: BookOpen,
    title: "Significant Figures Rules",
    desc: "Understand the basic rules.",
    cta: "Read Guide",
    target: "rules" as Page,
  },
  {
    icon: Calculator,
    title: "Significant Figures Examples",
    desc: "Learn with worked examples.",
    cta: "View Examples",
    target: "examples" as Page,
  },
  {
    icon: Divide,
    title: "Rounding Guide",
    desc: "Learn how to round correctly.",
    cta: "Read Guide",
    target: "significant-figures-rounding" as Page,
  },
  {
    icon: Sigma,
    title: "Scientific Notation",
    desc: "Explore powers of ten.",
    cta: "Learn More",
    target: "scientific-notation" as Page,
  },
];

export function AboutResourcesFold({ go }: AboutResourcesFoldProps) {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Explore Our Learning Resources
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Continue learning with our significant figures guides and
            examples.
          </p>
        </div> */}
        
         <div className="mx-auto mb-6 max-w-2xl text-center ">
         
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm">
            <Target size={14} />
            Our Learning Resources
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-5xl">
            Explore Our Learning Resources
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base">
           Continue learning with our significant figures guides and
            examples.
          </p>
        </div>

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
