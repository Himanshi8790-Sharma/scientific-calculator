import React from "react";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";
import { Page } from "../../types";

interface BlogCtaSectionProps {
  go: (p: Page) => void;
  title?: string;
  description?: string;
}

export function BlogCtaSection({
  go,
  title = "Apply These Rules in Real Time",
  description = "Test any measurement, rounding target, or arithmetic expression using our Significant Figures Calculator with instant notation breakdown.",
}: BlogCtaSectionProps) {
  return (
    <section className="pt-10 ">
      <div className="relative overflow-hidden rounded-2xl border border-[#1d4f82] bg-gradient-to-br from-[#0a2b4b] via-[#102e50] to-[#174f84] p-7 text-white shadow-md sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#2f75bd]/25 blur-3xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#cde6ff]">
              <Calculator className="h-3.5 w-3.5" />
              <span>Interactive Precision Tool</span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-[1.875rem]">
              {title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#d7e6f5] sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => go("calculator")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0a2b4b] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eff6fd]"
            >
              <span>Open Sig Fig Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* <button
              type="button"
              onClick={() => go("rules")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" />
              <span>Explore Rules</span>
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
