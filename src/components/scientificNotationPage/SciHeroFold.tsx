import React, { useState } from "react";
import { ArrowDown, ArrowRight, Atom, Calculator } from "lucide-react";
import type { Page } from "../../types";
import {
  analyzeScientificNotation,
  countSignificantFigures,
  isValidNumber,
  toScientificNotation,
  toSuperscript,
} from "../../utils/sigfig";

interface SciHeroFoldProps {
  go: (p: Page) => void;
}

export function SciHeroFold({ go }: SciHeroFoldProps) {
  const [sample, setSample] = useState("950104");
  const valid = isValidNumber(sample);
  const sigCount = valid ? countSignificantFigures(sample) : 1;
  const formatted = valid ? toScientificNotation(sample, sigCount) : "—";
  const analysis = valid ? analyzeScientificNotation(sample, sigCount) : null;

  const scrollToGuide = () => {
    document
      .getElementById("what-is-sci")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Narrative */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891] shadow-2xs">
              <Atom size={13} />
              LEARNING RESOURCE · SCIENTIFIC NOTATION
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-[#0a2b4b]">
              Scientific Notation: Understanding Large and Small Numbers
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#607184]">
              Learn how to express very large and very small numbers using
              powers of 10, understand the standard format, and solve examples
              with ease.
            </p>

            {/* Formula Box */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-[#dce5ed] bg-white px-5 py-3 shadow-2xs">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#607184]">
                  Scientific Notation Format
                </p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-[#174f84]">
                  a × 10<sup className="text-sm">n</sup>
                </p>
              </div>
              <span className="h-8 w-px bg-slate-200 hidden sm:block" />
              <span className="rounded-lg bg-[#edf5fc] px-2.5 py-1 font-mono text-xs font-semibold text-[#185891]">
                1 &le; |a| &lt; 10
              </span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0d3c6a] hover:shadow-md sm:text-base"
              >
                <span>Use Our Calculator</span>
                <ArrowRight size={16} />
              </button>

              {/* <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfdce7] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#102e50] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
              >
                <Calculator size={16} className="text-[#185891]" />
                <span>Open Calculator</span>
                <ArrowRight size={15} />
              </button> */}
            </div>
          </div>

          {/* Right Interactive Converter Showcase */}
          <div className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-7 shadow-[0_14px_40px_rgba(16,46,80,0.07)]">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#185891]">
                  Live Converter
                </p>
                <h2 className="text-base font-bold text-[#0a2b4b]">
                  Standard to Scientific Form
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["725000", "3600000", "0.00045"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSample(preset)}
                    className="rounded-lg border border-blue-100 bg-[#f4f8fc] px-2.5 py-1 font-mono text-[11px] font-medium text-[#174f84] transition hover:bg-[#e2f0fc]"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 focus-within:border-[#2f75bd] focus-within:bg-white transition">
              <label
                htmlFor="sci-hero-input"
                className="block text-[11px] font-medium text-[#607184]"
              >
                Enter standard number
              </label>
              <input
                id="sci-hero-input"
                type="text"
                value={sample}
                onChange={(e) => setSample(e.target.value)}
                className="mt-0.5 w-full bg-transparent font-mono text-lg sm:text-xl font-bold text-[#0a2b4b] outline-none"
                placeholder="950104"
              />
            </div>

            <div className="mt-4 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-4">
              <p className="text-xs font-semibold text-[#15803d]">
                Scientific Notation
              </p>
              <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                {formatted}
              </p>
              {analysis && (
                <div className="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-emerald-200/70 text-center">
                  <div className="rounded-xl bg-white/90 px-2 py-1.5">
                    <p className="text-[10px] uppercase text-[#607184] font-semibold">
                      Coefficient
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#0a2b4b]">
                      {analysis.coefficient}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/90 px-2 py-1.5">
                    <p className="text-[10px] uppercase text-[#607184] font-semibold">
                      Base
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#0a2b4b]">
                      10
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/90 px-2 py-1.5">
                    <p className="text-[10px] uppercase text-[#607184] font-semibold">
                      Exponent
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#174f84]">
                      10{toSuperscript(analysis.exponent)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#607184] text-center">
              <span className="font-semibold text-[#174f84]">Note:</span> Keep
              the converter values and result aligned in the same clean, minimal
              style as the reference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
