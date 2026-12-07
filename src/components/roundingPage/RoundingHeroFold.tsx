import React, { useState } from "react";
import { ArrowDown, ArrowRight, Calculator, CheckCircle2, Sparkles } from "lucide-react";
import type { Page } from "../../types";
import { analyzeRounding, isValidNumber, roundToSignificantFigures } from "../../utils/sigfig";

interface RoundingHeroFoldProps {
  go: (p: Page) => void;
}

export function RoundingHeroFold({ go }: RoundingHeroFoldProps) {
  const [sample, setSample] = useState("8,746.32");
  const [sigFigs, setSigFigs] = useState(3);

  const valid = isValidNumber(sample);
  const rounded = valid ? roundToSignificantFigures(sample, sigFigs) : "—";
  const analysis = valid ? analyzeRounding(sample, sigFigs) : null;

  const scrollToRules = () => {
    document.getElementById("rounding-rules")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left Narrative */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891] shadow-2xs">
              <Sparkles size={13} />
              Learning Guide · Rounding Made Easy
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight text-[#0a2b4b]">
              Significant Figures Rounding
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#607184]">
              Learn how to round numbers to the correct significant figures with
              easy rules and clear examples. Make every calculation simple and
              accurate!
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
              >
                <Calculator size={17} />
                <span>Try Rounding Calculator</span>
                <ArrowRight size={16} />
              </button>

              {/* <button
                type="button"
                onClick={scrollToRules}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfdce7] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#102e50] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
              >
                <span>Explore Rules</span>
                <ArrowDown size={15} />
              </button> */}
            </div>
          </div>

          {/* Right Classic Live Rounding Card */}
          <div className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-7 shadow-[0_14px_40px_rgba(16,46,80,0.07)]">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#185891]">
                  Live Preview
                </p>
                <h2 className="text-base font-bold text-[#0a2b4b]">
                  Rounding Sandbox
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "8,746.32", sf: 3 },
                  { label: "0.00450", sf: 2 },
                  { label: "9876", sf: 2 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setSample(preset.label);
                      setSigFigs(preset.sf);
                    }}
                    className="rounded-lg border border-blue-100 bg-[#f4f8fc] px-2.5 py-1 font-mono text-[11px] font-medium text-[#174f84] transition hover:bg-[#e2f0fc]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
              <div className="rounded-2xl border border-[#cfdce7] bg-[#f8fbfe] px-3.5 py-2.5 focus-within:border-[#2f75bd] focus-within:bg-white transition">
                <label
                  htmlFor="round-hero-input"
                  className="block text-[11px] font-medium text-[#607184]"
                >
                  Number
                </label>
                <input
                  id="round-hero-input"
                  type="text"
                  value={sample}
                  onChange={(e) => setSample(e.target.value)}
                  className="mt-0.5 w-full bg-transparent font-mono text-lg font-bold text-[#0a2b4b] outline-none"
                  placeholder="8,746.32"
                />
              </div>

              <div className="rounded-2xl border border-[#cfdce7] bg-[#f8fbfe] px-3.5 py-2.5">
                <span className="block text-[11px] font-medium text-[#607184] mb-1">
                  Target Sig Figs
                </span>
                <div className="flex items-center gap-1">
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setSigFigs(n)}
                      className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                        sigFigs === n
                          ? "bg-[#174f84] text-white shadow-2xs"
                          : "bg-white text-[#102e50] border border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#15803d]">
                  Rounded to {sigFigs} significant figures
                </span>
                <CheckCircle2 size={16} className="text-[#159765]" />
              </div>
              <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                {rounded}
              </p>
              {analysis && analysis.checkDigit !== null && (
                <p className="mt-1.5 text-xs text-[#166534]">
                  Decision digit is <strong className="font-mono">{analysis.checkDigit}</strong>{" "}
                  ({analysis.roundedUp ? "≥ 5 → round up" : "< 5 → keep unchanged"}).
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
