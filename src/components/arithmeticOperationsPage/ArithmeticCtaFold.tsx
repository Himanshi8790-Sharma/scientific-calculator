import React from "react";
import { ArrowRight, Calculator } from "lucide-react";
import type { Page } from "../../types";

interface ArithmeticCtaFoldProps {
  go: (p: Page) => void;
}

export function ArithmeticCtaFold({ go }: ArithmeticCtaFoldProps) {
  return (
    <section className="site-container pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-5 py-10 sm:px-10 sm:py-12 text-center text-white shadow-lg">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/[0.06]" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
           Ready to Solve Math Problems Faster?
          </h2>

          <p className="mx-auto mt-2.5 max-w-xl text-xs sm:text-base text-blue-100/80">
           Simplify addition, subtraction, multiplication, and division with an easy-to-use calculator. Get started and calculate with confidence.
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => go("home")}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#102e50] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl"
            >
              <Calculator size={17} />
              <span>Start Calculating</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
