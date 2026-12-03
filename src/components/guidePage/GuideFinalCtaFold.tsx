import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Page } from "../../types";

interface GuideFinalCtaFoldProps {
  go: (p: Page) => void;
}

export function GuideFinalCtaFold({ go }: GuideFinalCtaFoldProps) {
  return (
    <section className="site-container py-4 sm:py-6">
  <div className="group relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-5 py-10 text-center text-white shadow-lg sm:rounded-[28px] sm:px-10 sm:py-14 lg:py-16">

    {/* Decorative Background */}
    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/[0.08]" />
    <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/[0.06]" />
    <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-white/[0.08]" />

    <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:22px_22px]" />

    {/* Content */}
    <div className="relative z-10 mx-auto max-w-3xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-blue-100 sm:text-xs">
        <Sparkles size={14} />
        Start Learning with Confidence
      </span>

      <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
        Ready to Check Your
        <span className="block text-blue-200 sm:inline sm:pl-2">
          Significant Figures?
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
        Count, round and verify significant figures with ease.
        Get clear results and understand every calculation.
      </p>

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={() => go("home")}
          className="group/btn inline-flex w-full max-w-xs items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#102e50] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl active:translate-y-0 sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
        >
          Try Free Sig Fig Calculator
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover/btn:translate-x-1"
          />
        </button>
      </div>

      <p className="mt-5 text-xs font-medium text-blue-100/60">
        Simple to use · Free to explore · Made for learning
      </p>
    </div>
  </div>
</section>
  );
}
