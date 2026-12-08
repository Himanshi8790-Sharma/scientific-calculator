import React, { useState } from "react";
import { ArrowDown, ArrowRight, Calculator, CheckCircle2, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import type { Page } from "../../types";
import {
  analyzeSignificantFigures,
  isValidNumber,
  toDecimalNotation,
  toScientificNotation,
} from "../../utils/sigfig";

interface HowHeroFoldProps {
  go: (p: Page) => void;
}

const presets = ["0.007820", "2400", "3.145e6"];

export function HowHeroFold({ go }: HowHeroFoldProps) {
  const [sample, setSample] = useState("0.007820");
  const valid = isValidNumber(sample);
  const analysis = valid ? analyzeSignificantFigures(sample) : null;

  const scrollToWorkflow = () => {
    document.getElementById("how-does-it-work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-white px-4 py-12 sm:px-6 lg:py-16">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Narrative */}
          <div data-gsap="hero-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891] shadow-2xs">
              <Sparkles size={13} />
              ACCURACY THROUGH SMART CALCULATIONS
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-[#0a2b4b]">
              Simplifying Every Step of Numerical Precision
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#607184]">
              Every step from finding significant numbers to the application of
              rounding rules is aimed at simplifying the easier to understand
              calculations.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
              >
                <Calculator size={17} />
                <span>Try Our Smart Calculator</span>
                <ArrowRight size={16} />
              </button>

              {/* <button
                type="button"
                onClick={scrollToWorkflow}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfdce7] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#102e50] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
              >
                <span>Explore Workflow</span>
                <ArrowDown size={15} />
              </button> */}
            </div>

            {/* Trust Highlights */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#607184]">
              <span className="inline-flex items-center gap-1.5">
                <Cpu size={14} className="text-[#185891]" />
                Reliable Calculation Methods
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#159765]" />
                Clear Step-by-Step Results
              </span>
            </div>
          </div>

          {/* Right Live Engine Inspector */}
          <div
            data-gsap="hero-right"
            className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-7 shadow-[0_14px_40px_rgba(16,46,80,0.07)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#185891]">
                  LIVE CALCULATION PREVIEW
                </p>
                <h2 className="text-base font-bold text-[#0a2b4b]">
                  See How Numbers Are Processed
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSample(p)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                      sample === p
                        ? "border-[#174f84] bg-[#174f84] text-white"
                        : "border-blue-100 bg-[#f4f8fc] text-[#174f84] hover:bg-[#e2f0fc]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 focus-within:border-[#2f75bd] focus-within:bg-white transition">
              <label
                htmlFor="how-hero-input"
                className="block text-[11px] font-medium text-[#607184]"
              >
                Enter a numerical value
              </label>
              <input
                id="how-hero-input"
                type="text"
                value={sample}
                onChange={(e) => setSample(e.target.value)}
                className="mt-0.5 w-full bg-transparent font-mono text-lg sm:text-xl font-bold text-[#0a2b4b] outline-none"
                placeholder="0.007820"
              />
            </div>

            {analysis ? (
              <div className="mt-4 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-[#e4ebf2] bg-[#f8fbfe] p-3 min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#607184]">
                      Decimal Form
                    </p>
                    <p className="mt-1 font-mono font-bold text-[#0a2b4b] truncate" title={toDecimalNotation(sample)}>
                      {toDecimalNotation(sample)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e4ebf2] bg-[#f8fbfe] p-3 min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#607184]">
                      Scientific Notation
                    </p>
                    <p className="mt-1 font-mono font-bold text-[#174f84] truncate">
                      {toScientificNotation(sample)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[#c6f0d3] bg-[#effaf3] px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#166534]">
                      Significant Digits Detected
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#15803d] mt-0.5">
                      {analysis.significantDigits.join(", ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-2xl font-bold text-[#15803d]">
                      {analysis.sigCount}
                    </span>
                    <CheckCircle2 size={18} className="text-[#159765]" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
                Enter a valid numeric format such as 0.004560 or 6.022e23.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
