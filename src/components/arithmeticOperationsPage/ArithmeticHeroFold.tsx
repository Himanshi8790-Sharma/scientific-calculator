import React, { useState } from "react";
import { ArrowDown, ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import type { Page } from "../../types";
import { calculateWithSigFigs, isValidNumber, type Operation } from "../../utils/sigfig";

interface ArithmeticHeroFoldProps {
  go: (p: Page) => void;
}

const samplePresets: { a: string; op: Operation; b: string; label: string }[] = [
  { a: "12.11", op: "+", b: "18.0", label: "Addition" },
  { a: "45.67", op: "-", b: "2.3", label: "Subtraction" },
  { a: "4.56", op: "×", b: "1.4", label: "Multiplication" },
  { a: "9.876", op: "÷", b: "1.2", label: "Division" },
];

export function ArithmeticHeroFold({ go }: ArithmeticHeroFoldProps) {
  const [valA, setValA] = useState("4.56");
  const [op, setOp] = useState<Operation>("×");
  const [valB, setValB] = useState("1.4");

  const valid = isValidNumber(valA) && isValidNumber(valB);
  const calc = valid ? calculateWithSigFigs(valA, op, valB) : null;

  const scrollToRules = () => {
    document.getElementById("arithmetic-rules")?.scrollIntoView({ behavior: "smooth" });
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
              <Calculator size={13} />
              Learning Resources / Arithmetic Operations
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-[#0a2b4b]">
              Arithmetic Operations with Significant Figures
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#607184]">
              Learn how to add, subtract, multiply, and divide numbers while
              keeping the correct number of significant figures. Understand the
              rules with simple explanations and step-by-step examples.
            </p>

            {/* Scope Card */}
            {/* <div className="mt-5 rounded-2xl border border-[#dce5ed] bg-white px-5 py-3.5 shadow-2xs max-w-md">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#185891]">
                In this guide
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#102e50]">
                Addition · Subtraction · Multiplication · Division
              </p>
            </div> */}

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              {/* <button
                type="button"
                onClick={scrollToRules}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>Explore the Rules</span>
                <ArrowDown size={16} />
              </button> */}

              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>Open Calculator</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Right Live Interactive Arithmetic Sandbox */}
          <div className="rounded-3xl border border-[#dce5ed] bg-white p-5 sm:p-7 shadow-[0_14px_40px_rgba(16,46,80,0.07)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#185891]">
                  Live Rule Tester
                </p>
                <h2 className="text-base font-bold text-[#0a2b4b]">
                  Operation Precision Preview
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {samplePresets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setValA(p.a);
                      setOp(p.op);
                      setValB(p.b);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      op === p.op && valA === p.a && valB === p.b
                        ? "border-[#174f84] bg-[#174f84] text-white"
                        : "border-blue-100 bg-[#f4f8fc] text-[#174f84] hover:bg-[#e2f0fc]"
                    }`}
                  >
                    {p.op}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-[1fr_54px_1fr] gap-2">
              <input
                aria-label="First operand"
                value={valA}
                onChange={(e) => setValA(e.target.value)}
                className="rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-3 py-2.5 font-mono text-base font-semibold text-[#0a2b4b] outline-none focus:border-[#2f75bd] focus:bg-white min-w-0"
                placeholder="4.56"
              />
              <select
                aria-label="Operation"
                value={op}
                onChange={(e) => setOp(e.target.value as Operation)}
                className="rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-1 py-2.5 text-center text-base font-bold text-[#174f84] outline-none focus:border-[#2f75bd] cursor-pointer"
              >
                {(["+", "-", "×", "÷"] as Operation[]).map((sym) => (
                  <option key={sym} value={sym}>
                    {sym}
                  </option>
                ))}
              </select>
              <input
                aria-label="Second operand"
                value={valB}
                onChange={(e) => setValB(e.target.value)}
                className="rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-3 py-2.5 font-mono text-base font-semibold text-[#0a2b4b] outline-none focus:border-[#2f75bd] focus:bg-white min-w-0"
                placeholder="1.4"
              />
            </div>

            {calc ? (
              <div className="mt-4 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#15803d]">
                    Rounded Result ({calc.precision})
                  </span>
                  <CheckCircle2 size={16} className="text-[#159765]" />
                </div>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                  {calc.value}
                </p>
                <p className="mt-1.5 text-xs text-[#166534]">
                  Exact unrounded: <span className="font-mono font-semibold">{calc.raw}</span>
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
                Enter two valid numbers (and avoid dividing by zero).
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
