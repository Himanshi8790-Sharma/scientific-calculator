import React from "react";
import type { Page } from "../../types";
import { Icon } from "../common/Icons";

interface RulesCTAProps {
  go: (p: Page) => void;
}

export function RulesCTA({ go }: RulesCTAProps) {
  return (
    <section className="relative mt-14 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-6 py-9 text-center text-white sm:px-10">

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
      <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/[0.08]" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/[0.06]" />

      {/* Decorative Symbols */}
      <span className="pointer-events-none absolute left-[10%] top-[15%] hidden text-3xl font-light text-white/[0.08] sm:block">
        ±
      </span>

      <span className="pointer-events-none absolute right-[12%] bottom-[15%] hidden text-2xl font-light text-white/[0.08] sm:block">
        10⁻³
      </span>

      <div className="relative z-10 mx-auto max-w-2xl">

        {/* Label */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium tracking-wide text-blue-100">
          <Icon name="spark" size={13} />
          <span>Practice what you learned</span>
        </div>

        {/* Heading */}
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Know the rules.
          <br />
          Now put them to work.
        </h2>

        {/* Description */}
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-blue-100/75">
          Test your understanding with real numbers. Use the interactive
          calculator to count significant figures, round measurements, and
          explore scientific notation.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => go("home")}
          className="group mt-6 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#103454] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-[#123d63]"
        >
          <Icon name="calculator" size={16} />

          <span>Try the calculator</span>

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            <Icon name="arrow" size={16} />
          </span>
        </button>

        {/* Features */}
        {/* <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs text-blue-100/70">

          <span className="flex items-center gap-2">
            <Icon name="check" size={13} />
            Understand significant figures
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />

          <span className="flex items-center gap-2">
            <Icon name="check" size={13} />
            Practice with real numbers
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />

          <span className="flex items-center gap-2">
            <Icon name="check" size={13} />
            Build calculation confidence
          </span>

        </div> */}
      </div>
    </section>
  );
}