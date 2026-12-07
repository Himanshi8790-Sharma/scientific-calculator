import React from "react";
import { ArrowRight, Atom } from "lucide-react";
import type { Page } from "../../types";

interface SciCtaFoldProps {
  go: (p: Page) => void;
}

export function SciCtaFold({ go }: SciCtaFoldProps) {
 return (
  <section className="site-container pt-6 sm:pt-8">
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-5 py-10 text-center text-white shadow-lg sm:rounded-[28px] sm:px-10 sm:py-12">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/[0.06]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Simplify Numbers with Scientific Notation
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-xs text-blue-100/80 sm:text-base">
          Working with extremely large or tiny numbers? Convert them into an
          easier format and make calculations quicker and simpler.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => go("home")}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#102e50] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl sm:w-auto sm:text-base"
          >
            <Atom size={17} />
            <span>Convert Numbers Now</span>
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
