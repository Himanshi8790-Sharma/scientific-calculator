import React, { useState } from "react";
import { CheckCircle2, CircleSlash, HelpCircle } from "lucide-react";

interface DigitSample {
  label: string;
  value: string;
  digits: { char: string; role: string; counted: boolean }[];
  summary: string;
}

const digitSamples: DigitSample[] = [
  {
    label: "Decimal with Leading & Trailing Zeros",
    value: "0.004560",
    digits: [
      { char: "0", role: "Leading zero", counted: false },
      { char: ".", role: "Decimal point", counted: false },
      { char: "0", role: "Leading zero", counted: false },
      { char: "0", role: "Leading zero", counted: false },
      { char: "4", role: "Non-zero digit", counted: true },
      { char: "5", role: "Non-zero digit", counted: true },
      { char: "6", role: "Non-zero digit", counted: true },
      { char: "0", role: "Trailing decimal zero", counted: true },
    ],
    summary: "4 significant figures counted (4, 5, 6, 0). Leading 0.00 ignored.",
  },
  {
    label: "Captive & Trailing Decimal Zeros",
    value: "10.050",
    digits: [
      { char: "1", role: "Non-zero digit", counted: true },
      { char: "0", role: "Captive zero", counted: true },
      { char: ".", role: "Decimal point", counted: false },
      { char: "0", role: "Captive zero", counted: true },
      { char: "5", role: "Non-zero digit", counted: true },
      { char: "0", role: "Trailing decimal zero", counted: true },
    ],
    summary: "5 significant figures counted (1, 0, 0, 5, 0).",
  },
  {
    label: "Whole Number Without Decimal",
    value: "1200",
    digits: [
      { char: "1", role: "Non-zero digit", counted: true },
      { char: "2", role: "Non-zero digit", counted: true },
      { char: "0", role: "Trailing integer zero", counted: false },
      { char: "0", role: "Trailing integer zero", counted: false },
    ],
    summary: "2 significant figures counted (1, 2). Trailing zeros are placeholders.",
  },
];

const digitRules = [
  {
    type: "Non-zero digits (1–9)",
    counted: "Always counted",
    example: "456.7 → 4 sig figs",
    ok: true,
  },
  {
    type: "Captive zeros (between non-zeros)",
    counted: "Always counted",
    example: "1005 → 4 sig figs",
    ok: true,
  },
  {
    type: "Trailing zeros after decimal",
    counted: "Always counted",
    example: "12.300 → 5 sig figs",
    ok: true,
  },
  {
    type: "Leading zeros (before first 1–9)",
    counted: "Never counted",
    example: "0.0045 → 2 sig figs",
    ok: false,
  },
  {
    type: "Trailing zeros in whole numbers",
    counted: "Not counted (unless decimal shown)",
    example: "1200 → 2 sig figs",
    ok: false,
  },
];

export function WhatDigitsWeCalculateFold() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = digitSamples[selectedIdx];

  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center max-w-2xl mx-auto" data-gsap="reveal">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <HelpCircle size={13} />
            Digit Classification
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            What Digits Do We Calculate?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Explore which digits communicate experimental precision and which
            zeros act solely as decimal placeholders.
          </p>
        </div>

        {/* Interactive Digit Anatomy Explorer */}
        <div
          data-gsap="reveal"
          className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-5 sm:p-8 shadow-2xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-semibold text-[#102e50]">
              {current.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {digitSamples.map((s, idx) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    selectedIdx === idx
                      ? "border-[#174f84] bg-[#174f84] text-white"
                      : "border-[#dce5ed] bg-white text-[#102e50] hover:border-blue-300"
                  }`}
                >
                  {s.value}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-2xl border border-[#dce5ed] bg-white px-4 py-6">
            {current.digits.map((d, i) => {
              if (d.char === ".") {
                return (
                  <span
                    key={i}
                    className="px-1 font-mono text-2xl font-bold text-slate-400"
                  >
                    .
                  </span>
                );
              }
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <span
                    className={`flex h-12 w-10 sm:h-14 sm:w-12 items-center justify-center rounded-xl border font-mono text-xl sm:text-2xl font-bold shadow-2xs ${
                      d.counted
                        ? "border-[#b8dbfd] bg-[#dceeff] text-[#0f4c81]"
                        : "border-slate-200 bg-[#f1f5f9] text-slate-400"
                    }`}
                  >
                    {d.char}
                  </span>
                  <span className="max-w-[70px] text-center text-[10px] leading-tight text-[#607184]">
                    {d.role}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-center text-xs sm:text-sm font-medium text-[#15803d]">
            {current.summary}
          </p>
        </div>

        {/* Clean Summary Reference Table */}
        <div
          data-gsap="reveal"
          className="mt-7 overflow-x-auto rounded-2xl border border-[#dce5ed] bg-white shadow-2xs"
        >
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e4ebf2] bg-[#f4f8fc] text-xs font-bold uppercase tracking-wider text-[#102e50]">
                <th className="px-5 py-3.5">Digit Category</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {digitRules.map((rule) => (
                <tr key={rule.type} className="hover:bg-[#f8fbfe] transition">
                  <td className="px-5 py-3.5 font-semibold text-[#0a2b4b]">
                    {rule.type}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        rule.ok
                          ? "bg-[#e2f9ea] text-[#15803d]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {rule.ok ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <CircleSlash size={13} />
                      )}
                      {rule.counted}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[#174f84] font-medium">
                    {rule.example}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
