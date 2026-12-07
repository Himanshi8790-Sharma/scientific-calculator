import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Page } from "../../types";

interface AboutFinalCtaFoldProps {
  go: (p: Page) => void;
}

export function AboutFinalCtaFold({ go }: AboutFinalCtaFoldProps) {
  return (
   <section className="site-container pt-6 sm:pt-8">
  <div className="group relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-5 py-11 text-center text-white shadow-lg sm:rounded-[28px] sm:px-10 sm:py-14 lg:py-16">

    {/* Decorative Elements */}
    <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
    <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/[0.06]" />
    <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-white/[0.07]" />

    <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:22px_22px]" />

    {/* Content */}
    <div className="relative z-10 mx-auto max-w-3xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100 sm:text-xs">
        <Sparkles size={14} />
        Learn with Confidence
      </span>

      <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
        Bring More Clarity to Every 
        <span className="block text-blue-200 sm:inline sm:pl-2">
          Number
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
       Make significant figure calculations easier with simple tools and helpful explanations. Explore a smarter way to understand numerical precision and get reliable results.
      </p>

      <button
        type="button"
        onClick={() => go("home")}
        className="group/btn mt-7 inline-flex w-full max-w-xs items-center justify-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#102e50] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl active:translate-y-0 sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
      >
        Use the Calculator 
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      </button>
    </div>
  </div>
</section>
  );
}
