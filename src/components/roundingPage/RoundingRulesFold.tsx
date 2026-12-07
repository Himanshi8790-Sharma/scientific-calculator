import React from "react";
import { ArrowDown, ArrowUp, CircleDot, Info, RefreshCw } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const roundingRules = [
  {
    icon: ArrowDown,
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Round Down",
    original: "7.432",
    precision: "3 significant figures",
    result: "7.43",
    badge: "Next digit 2",
    badgeStyle: "bg-[#e2f9ea] text-[#15803d] border-emerald-200",
  },
  {
    icon: ArrowUp,
    iconBg: "bg-blue-50 text-[#174f84] border-blue-200",
    title: "Round Up",
    original: "5.678",
    precision: "3 significant figures",
    result: "5.68",
    badge: "Next digit 8",
    badgeStyle: "bg-[#e2f9ea] text-[#15803d] border-emerald-200",
  },
  {
    icon: CircleDot,
    iconBg: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Leading Zeros",
    original: "0.003846",
    precision: "2 significant figures",
    result: "0.0038",
    badge: "Ignore leading zeros",
    badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Carry Over",
    original: "4.998",
    precision: "2 significant figures",
    result: "5.0",
    badge: "9 carries over",
    badgeStyle: "bg-[#edf5fc] text-[#174f84] border-blue-200",
  },
];

export function RoundingRulesFold() {
  return (
    <section id="rounding-rules" className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-9 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Significant Figures Rounding Rules
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Understand the basic rules with simple visual examples.
          </p>
        </div> */}
        <SectionHeading
  badge="Rounding Rules"
  title="Significant Figures Rounding Rules"
  description="Learn the basic rounding rules with easy examples."
/>

        {/* 2x2 Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {roundingRules.map((rule) => {
            const LucideIcon = rule.icon;
            return (
              <div
                key={rule.title}
                className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${rule.iconBg}`}
                    >
                      <LucideIcon size={17} />
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                      {rule.title}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${rule.badgeStyle}`}
                  >
                    {rule.badge}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 rounded-xl border border-[#edf2f7] bg-[#f8fbfe] px-4 py-3.5">
                  <div>
                    <p className="font-mono text-xl sm:text-2xl font-bold text-[#0a2b4b]">
                      {rule.original}
                    </p>
                    <p className="mt-0.5 text-xs text-[#607184]">
                      {rule.precision}
                    </p>
                  </div>

                  <span className="font-mono text-xl sm:text-2xl font-bold text-[#15803d]">
                    {rule.result}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout Note */}
        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-white px-5 py-4 text-xs sm:text-sm text-[#315b83] shadow-2xs">
          <Info size={17} className="mt-0.5 shrink-0 text-[#2f75bd]" />
          <p>
            <strong className="font-semibold text-[#0a2b4b]">Note: </strong>
            Use scientific notation when trailing zeros are needed to show the
            exact precision.
          </p>
        </div>
      </div>
    </section>
  );
}
