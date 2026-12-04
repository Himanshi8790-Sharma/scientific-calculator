import React from "react";
import { ArrowRight, BookOpenCheck, Calculator, Compass, GraduationCap } from "lucide-react";
import type { Page } from "../../types";

interface WhyIsItUsefulFoldProps {
  go: (p: Page) => void;
}

const benefits = [
  {
    icon: GraduationCap,
    title: "Learn the Logic Behind Every Answer",
    desc: "Instead of displaying a bare number, each result shows exactly why leading or trailing zeros were included or excluded.",
  },
  {
    icon: BookOpenCheck,
    title: "Prevent Costly Lab & Exam Rounding Errors",
    desc: "Verify homework, physics uncertainty bounds, and chemistry titration calculations before submitting your final report.",
  },
  {
    icon: Compass,
    title: "Seamless Mode Switching",
    desc: "Type your measurement once and automatically sync its precision across Counting, Rounding, Arithmetic, and Scientific Notation.",
  },
];

export function WhyIsItUsefulFold({ go }: WhyIsItUsefulFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Featured Gradient Card with Calculator Link */}
          <div
            data-gsap="reveal"
            className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#174f84] p-7 sm:p-9 text-white shadow-md"
          >
            <div>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-blue-100">
                Why Is It Useful?
              </span>

              <h2 className="mt-4 text-2xl sm:text-3xl font-bold leading-snug tracking-tight">
                Turn Uncertain Digits Into Clear Scientific Reporting
              </h2>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-blue-100/85">
                Significant figures represent real instrument precision. Whether
                you are balancing stoichiometry problems, reporting physics
                measurements, or checking engineering tolerances, knowing how the
                rules apply saves time and builds accuracy.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <button
                type="button"
                onClick={() => go("calculator")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#102e50] shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <Calculator size={16} />
                <span>Go to Calculator Page</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Right 3 Stacked Horizontal Strips */}
          <div data-gsap="stagger-group" className="flex flex-col justify-between gap-4">
            {benefits.map((item) => {
              const LucideIcon = item.icon;
              return (
                <div
                  key={item.title}
                  data-gsap-item="card"
                  className="flex items-start gap-4 rounded-2xl border border-[#dce5ed] bg-white p-5 sm:p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#174f84] border border-blue-100">
                    <LucideIcon size={20} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0a2b4b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#607184]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
