import React from "react";
import { ArrowRight } from "lucide-react";
import type { Page } from "../../types";

interface SciSigFigRelationFoldProps {
  go: (p: Page) => void;
}

export function SciSigFigRelationFold({ go }: SciSigFigRelationFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-10 shadow-2xs">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How Is Scientific Notation Related to Significant Figures?
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#607184]">
            Scientific notation makes it easier to identify how many significant
            figures a number contains. The digits in the coefficient represent
            the significant figures.
          </p>

          {/* Highlight Example Box */}
          <div className="mt-6 rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
              Example:
            </p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl font-bold text-[#102e50]">
              4,500 = 4.5 × 10³
            </p>

            <div className="mt-5 text-center">
              <p className="font-mono text-3xl sm:text-4xl font-bold text-[#0a2b4b]">
                <span className="rounded-lg bg-[#e2f9ea] px-2.5 py-0.5 text-[#15803d]">
                  4.5
                </span>{" "}
                × 10³
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
                The coefficient{" "}
                <strong className="font-mono text-[#15803d]">4.5</strong>{" "}
                contains 2 significant figures.
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-[#607184]">
            Scientific notation is especially useful when zeros make the number
            of significant figures unclear.
          </p>

          <button
            type="button"
            onClick={() => go("rules")}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#174f84] hover:text-[#0d3c6a]"
          >
            <span>Learn more about Significant Figures Rules</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
