import React from "react";
import { ArrowRight, Calculator } from "lucide-react";
import type { Page } from "../../types";

interface RoundingCtaFoldProps {
  go: (p: Page) => void;
}

export function RoundingCtaFold({ go }: RoundingCtaFoldProps) {
  return (
    <section className="site-container pt-6 ">
      <div className="group relative isolate overflow-hidden rounded-2xl border border-[#245477] bg-[#0b2d4d] px-5 py-7 text-center text-white shadow-[0_12px_35px_rgba(10,43,75,0.12)] sm:rounded-[24px] sm:px-8 sm:py-9">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full border border-white/[0.06]" />
          <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full border border-white/[0.06]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d4d] via-transparent to-[#164b73]/60" />
        </div>

        <div className="relative mx-auto max-w-2xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
            Make Every Digit Count
          </span>

          <h2 className="mt-3 text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
            Ready to Round Numbers
            <span className="block text-blue-200">
              With Confidence?
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-blue-100/80 sm:text-sm sm:leading-6">
            Use our interactive Significant Figures Calculator to round values,
            identify decision digits and understand every calculation with ease.
          </p>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => go("home")}
              className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#102e50] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl sm:w-auto sm:px-6 sm:text-sm"
            >
              <Calculator size={16} />
              <span>Try Significant Figures Calculator</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </button>
          </div>

          <div className="mx-auto mt-5 h-px max-w-xs bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* <p className="mt-3 text-[10px] font-medium tracking-wide text-blue-100/60 sm:text-xs">
            Simple to use <span className="mx-1.5">•</span>
            Clear explanations <span className="mx-1.5">•</span>
            Accurate results
          </p> */}

        </div>
      </div>
    </section>
  );
}
