import React, { useState } from "react";
import { ArrowRight, Atom, Calculator, Hash, RefreshCw, Sparkles } from "lucide-react";
import type { Page } from "../../types";

interface CalculationModesFoldProps {
  go: (p: Page) => void;
}

const modes = [
  {
    key: "sigfig",
    label: "Sig Fig",
    icon: Sparkles,
    title: "Complete Precision Breakdown",
    desc: "Simultaneously computes decimal notation, total significant figures, decimal places, scientific notation, and E-notation with visual digit tiles.",
    input: "0.007825",
    output: "3 Significant Figures",
    extra: "Scientific: 7.83 × 10⁻³ · E-Notation: 7.83e-3",
  },
  {
    key: "count",
    label: "Count",
    icon: Hash,
    title: "Zero & Digit Classification",
    desc: "Breaks down non-zero digits, captive zeros, leading zeros, and trailing zeros one by one so learners see exactly why each digit counts.",
    input: "00340.50",
    output: "5 Significant Figures",
    extra: "Non-Zero: 3 · Captive: 1 · Trailing: 1 · Leading: 2",
  },
  {
    key: "round",
    label: "Rounding",
    icon: RefreshCw,
    title: "Precision Rounding Engine",
    desc: "Rounds any number to N significant figures using standard STEM half-up rounding, highlighting both kept digits and the decision digit.",
    input: "754567 → 4 sig figs",
    output: "754600",
    extra: "Decision digit is 6 (≥ 5) → rounds 5 up to 6",
  },
  {
    key: "calculate",
    label: "Calculate",
    icon: Calculator,
    title: "Arithmetic Precision Rules",
    desc: "Evaluates +, −, ×, and ÷ while automatically applying least decimal places for addition/subtraction or fewest sig figs for multiplication/division.",
    input: "4.56 × 1.4",
    output: "6.4",
    extra: "Raw exact: 6.384 → rounded to 2 sig figs",
  },
  {
    key: "scientific",
    label: "Scientific",
    icon: Atom,
    title: "Normalized Powers of Ten",
    desc: "Normalizes very large or small values into a × 10ⁿ while preserving the exact significant-figure count in the coefficient.",
    input: "0.00032 → 2 sig figs",
    output: "3.2 × 10⁻⁴",
    extra: "Decimal shifted 4 places right · Coefficient: 3.2",
  },
];

export function CalculationModesFold({ go }: CalculationModesFoldProps) {
  const [activeKey, setActiveKey] = useState("sigfig");
  const current = modes.find((m) => m.key === activeKey) || modes[0];

  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center max-w-2xl mx-auto" data-gsap="reveal">
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            FIVE POWERFUL TOOLS
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Precision Made Simple. Results Made Accurate
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Explore multiple calculation modes designed to simplify complex
            numerical tasks with accuracy and ease.
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          data-gsap="reveal"
          className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-8 shadow-2xs"
        >
          <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-5">
            {modes.map((m) => {
              const LucideIcon = m.icon;
              const isActive = m.key === activeKey;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setActiveKey(m.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#174f84] text-white shadow-sm"
                      : "bg-[#f4f8fc] text-[#102e50] hover:bg-[#e2f0fc]"
                  }`}
                >
                  <LucideIcon size={15} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h3 className="text-xl font-bold text-[#0a2b4b]">
                {current.title}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                {current.desc}
              </p>
              <button
                type="button"
                onClick={() => go("calculator")}
                className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#174f84] hover:text-[#0d3c6a]"
              >
                <span>Open {current.label} in Calculator</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#607184]">
                Input Value
              </p>
              <p className="mt-1 font-mono text-base sm:text-lg font-bold text-[#0a2b4b]">
                {current.input}
              </p>

              <div className="my-3.5 border-t border-slate-200/80" />

              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#15803d]">
                Calculated Result
              </p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#15803d]">
                {current.output}
              </p>
              <p className="mt-1.5 text-xs text-[#607184]">{current.extra}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
