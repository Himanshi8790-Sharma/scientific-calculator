import React from "react";
import { ArrowRight, BookOpen, Calculator, Sparkles } from "lucide-react";
import type { Page } from "../../types";

interface HowFinalCtaFoldProps {
  go: (p: Page) => void;
}

export function HowFinalCtaFold({ go }: HowFinalCtaFoldProps) {
  return (
    <section className="site-container pt-8 ">
      <div
        data-gsap="reveal"
        className="relative overflow-hidden rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-6 py-10 sm:px-12 sm:py-14 text-center text-white shadow-lg"
      >
        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/[0.06]" />

        <span className="pointer-events-none absolute left-[10%] top-[18%] hidden text-3xl font-light text-white/[0.08] sm:block">
          ±
        </span>
        <span className="pointer-events-none absolute right-[12%] bottom-[18%] hidden text-2xl font-light text-white/[0.08] sm:block">
          10⁻³
        </span>

        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-100">
            <Sparkles size={13} />
            <span>CALCULATE WITH PRECISION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Demonstrate accuracy in calculations with all numerical values.
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-xs sm:text-base leading-relaxed text-blue-100/80">
            Simplify significant figures, rounding and scientific notation with
            one easy-to-use calculator. Make numerical precision effortless.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => go("calculator")}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#102e50] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <Calculator size={16} />
              <span>Use Sig Fig Calculator</span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            {/* <button
              type="button"
              onClick={() => go("examples")}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <BookOpen size={16} />
              <span>Explore Worked Examples</span>
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
