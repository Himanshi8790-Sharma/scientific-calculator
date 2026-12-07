import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { Page } from "../../types";
import {
  countSignificantFigures,
  isValidNumber,
  toScientificNotation,
} from "../../utils/sigfig";

interface AboutHeroFoldProps {
  go: (p: Page) => void;
}

export function AboutHeroFold({ go }: AboutHeroFoldProps) {
  const [sample, setSample] = useState("0.004560");
  const valid = isValidNumber(sample);
  const sigCount = valid ? countSignificantFigures(sample) : 0;
  const sciNotation = valid ? toScientificNotation(sample) : "—";

  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-white px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[360px] lg:py-24">
      {/* Subtle Glow */}
      <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Narrative */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891] shadow-2xs">
              <Sparkles size={13} />
              About SigFigLab
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-[#0a2b4b]">
              Making Complex Calculations Simple with Sig Fig Calculator
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#607184]">
              Learn about significant figures using simple tools, clear examples and step-by-step explanations.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>Explore Calculator</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-sm font-medium text-[#607184]">
              Learn about our tools and approach.
            </p>
          </div>

          {/* Right Calculator Preview Card */}
          <div className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-7 shadow-[0_12px_36px_rgba(16,46,80,0.06)]">
            <h2 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
              Significant Figures Calculator
            </h2>

            <div className="mt-4 rounded-2xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 focus-within:border-[#2f75bd] focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 transition">
              <label
                htmlFor="about-hero-preview"
                className="block text-[11px] font-medium text-[#607184]"
              >
                Enter a number
              </label>
              <input
                id="about-hero-preview"
                type="text"
                value={sample}
                onChange={(e) => setSample(e.target.value)}
                className="mt-0.5 w-full bg-transparent font-mono text-lg sm:text-xl font-bold text-[#0a2b4b] outline-none"
                placeholder="0.004560"
              />
            </div>

            <div className="mt-4 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#15803d]">
                  {valid ? "Calculation Complete!" : "Enter a valid number"}
                </span>
                {valid && (
                  <CheckCircle2 size={16} className="text-[#159765]" />
                )}
              </div>

              <p className="mt-1 text-2xl sm:text-3xl font-bold text-[#15803d]">
                {valid ? `${sigCount} Significant Figure${sigCount === 1 ? "" : "s"}` : "—"}
              </p>

              <p className="mt-1.5 text-xs sm:text-sm text-[#166534]">
                Scientific notation:{" "}
                <span className="font-mono font-semibold">{sciNotation}</span>
              </p>
            </div>

            {/* <p className="mt-3 text-xs text-[#607184]">
              Interactive calculator preview
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}
