
import React, { useState } from "react";
import {
  Calculator,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import {
  analyzeSignificantFigures,
  isValidNumber,
} from "../../utils/sigfig";

function formatDigitsSentence(digits: string[]): string {
  if (digits.length === 0) return "There are no significant digits.";

  if (digits.length === 1) {
    return `The significant digit is ${digits[0]}.`;
  }

  const last = digits[digits.length - 1];
  const rest = digits.slice(0, -1).join(", ");

  return `The significant digits are ${rest} and ${last}.`;
}

export function GuideCalculatorFold() {
  const [input, setInput] = useState("305.080");
  const [submittedValue, setSubmittedValue] = useState("305.080");
  const [error, setError] = useState("");

  const analysis = analyzeSignificantFigures(submittedValue);

  const handleCalculate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValidNumber(input)) {
      setError(
        "Please enter a valid number, such as 0.004560, 1200, or 6.022e23."
      );
      return;
    }

    setError("");
    setSubmittedValue(input.trim());
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f8fbfe] to-[#eef5fb] px-4 py-6 sm:px-6 sm:py-7 lg:py-8">

  {/* Background Decorations */}
  <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/20 blur-3xl" />

  <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sky-200/20 blur-3xl" />

  <div className="relative mx-auto max-w-5xl">

    {/* Heading Section */}
    <div className="flex items-start justify-between gap-4">

      <div className="min-w-0">

        {/* Label */}
        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-3 py-1 shadow-sm">

          <span className="h-2 w-2 rounded-full bg-[#2f75bd]" />

          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2472ae] sm:text-[11px]">
            Interactive Calculator Tool
          </span>

        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-2xl font-bold leading-tight tracking-tight text-[#102e50] sm:text-3xl lg:text-[36px]">
          Significant Figures Examples
        </h1>

        {/* Description */}
        <p className="mt-1.5 max-w-3xl text-sm leading-6 text-[#607184] sm:text-base">
          Not sure what exactly all the digits in a number are worth? The
          following examples of significant figures demonstrate the reasoning
          behind each answer. Write any number below, and then find which
          digits are significant and why.
        </p>

      </div>

      {/* Icon */}
    

    </div>

    {/* Calculator White Outer Box */}
    <div className="mt-5 rounded-2xl border border-[#dce5ed] bg-white p-4 shadow-[0_8px_25px_rgba(16,46,80,0.06)] sm:p-5 lg:p-5">

      {/* Input Form */}
      <form onSubmit={handleCalculate}>

        <label
          htmlFor="guide-calc-input"
          className="mb-1.5 block text-xs font-semibold text-[#102e50] sm:text-sm"
        >
          Enter Your Number
        </label>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">

          {/* Input */}
          <input
            id="guide-calc-input"
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);

              if (error) {
                setError("");
              }
            }}
            placeholder="e.g. 305.080"
            className="min-w-0 flex-1 rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 font-mono text-base font-semibold text-[#102e50] outline-none transition-all duration-300 placeholder:font-normal placeholder:text-[#94a3b8] focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100 sm:py-3 sm:text-lg"
          />

          {/* Calculate Button */}
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#174f84]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102e50] hover:shadow-lg active:scale-[0.99] sm:min-w-[200px]"
          >
            <Calculator size={17} />

            Calculate Result

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

        </div>

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="mt-2 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}

      </form>

      {/* Dynamic Result */}
      {analysis && (
        <div className="mt-4 overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50/70">

          <div className="grid gap-3 p-3.5 sm:grid-cols-2 sm:items-center sm:px-5 sm:py-3.5">

            {/* Given Number */}
            <div className="min-w-0">

              <p className="text-xs font-medium text-[#607184]">
                Given Number
              </p>

              <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-[#102e50] sm:text-3xl break-all">
                {submittedValue}
              </p>

              <p className="mt-0.5 text-[11px] leading-5 text-[#607184]">
                Identify the digits that are significant in this number.
              </p>

            </div>

            {/* Result */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-white/80 px-4 py-3">

              <div className="min-w-0">

                <p className="text-[11px] font-semibold text-emerald-700">
                  Correct Result
                </p>

                <div className="mt-0.5 flex flex-wrap items-baseline gap-2">

                  <span className="text-3xl font-bold text-emerald-600 sm:text-4xl">
                    {analysis.sigCount}
                  </span>

                  <span className="text-xs font-semibold text-emerald-800">
                    Significant Figures
                  </span>

                </div>

              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={21} />
              </div>

            </div>

          </div>

          {/* Result Information */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-emerald-100 bg-white/50 px-4 py-2.5 sm:px-5">

            <span className="flex items-center gap-2 text-[11px] font-medium text-[#607184]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />

              {analysis.sigCount} significant digits identified
            </span>

            <span className="flex items-center gap-2 text-[11px] font-medium text-[#607184]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />

              {formatDigitsSentence(analysis.significantDigits)}
            </span>

          </div>

        </div>
      )}

    </div>
{/* Full Calculator CTA */}
<div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">

  <a
    href="/home"
    className="group inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[#174f84] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#174f84]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102e50] hover:shadow-lg"
  >
    Try Full Calculator

    <ArrowRight
      size={15}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </a>

  <p className="flex items-center gap-2 text-xs text-[#607184]">
    <Sparkles size={15} className="shrink-0 text-[#2f75bd]" />
    Learn and practice significant figures easily.
  </p>

</div>
   

  </div>
</section>
  );
}