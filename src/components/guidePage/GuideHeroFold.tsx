import React from "react";
import { ArrowRight, BookOpen, Calculator, CheckCircle2 } from "lucide-react";
import type { Page } from "../../types";

interface GuideHeroFoldProps {
  go: (p: Page) => void;
}

export function GuideHeroFold({ go }: GuideHeroFoldProps) {
  const scrollToExamples = () => {
    const el = document.getElementById("counting-examples");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-white px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2472ae]">
            <BookOpen size={14} />
            <span>Examples Guide</span>
          </div>

          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0a2b4b]">
            Examples of Significant Figures Made Simple
          </h2>

          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#607184]">
            Good examples of significant figures are more effective than lengthy
            definitions. This Guide shows you how to count, round, and make
            calculations from short problems with clear answers.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={scrollToExamples}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5"
            >
              <span>Explore Examples</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => go("home")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfdce7] bg-white px-5 py-3 text-sm font-semibold text-[#102e50] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
            >
              <Calculator size={16} className="text-[#185891]" />
              <span>Try Calculator</span>
            </button>
          </div>

          {/* Quick Example Highlight */}
          <div className="mt-6 rounded-2xl border border-[#dce5ed] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#607184]">
                Quick Example
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e2f9ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803d]">
                <CheckCircle2 size={12} />3 Significant Figures
              </span>
            </div>

            <p className="mt-2 font-mono text-xl sm:text-2xl font-bold text-[#159765]">
              0.00720 = 3 SF
            </p>

            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
              The zeros before 7 only show the decimal position, so they
              don&apos;t count. The last zero is put after the decimal point and
              is counted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
