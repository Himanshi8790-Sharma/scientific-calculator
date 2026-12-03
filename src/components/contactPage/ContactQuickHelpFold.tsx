import React from "react";
import { ArrowRight, Calculator, HelpCircle } from "lucide-react";
import type { Page } from "../../types";

interface ContactQuickHelpFoldProps {
  go?: (p: Page) => void;
}

export function ContactQuickHelpFold({ go }: ContactQuickHelpFoldProps) {
  if (!go) return null;

  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-2">
          <div
            onClick={() => go("faq")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                go("faq");
              }
            }}
            className="group cursor-pointer rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                <HelpCircle size={19} />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                Looking for Immediate Answers?
              </h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
              Browse our Frequently Asked Questions covering zeros, rounding rules, and browser privacy.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#174f84]">
              <span>Visit FAQ Page</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          <div
            onClick={() => go("home")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                go("home");
              }
            }}
            className="group cursor-pointer rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#effaf3] text-[#15803d]">
                <Calculator size={19} />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                Test Your Calculation Instantly
              </h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[#607184]">
              Try any number or arithmetic expression with step-by-step explanations in our calculator.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#15803d]">
              <span>Open SigFig Calculator</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
