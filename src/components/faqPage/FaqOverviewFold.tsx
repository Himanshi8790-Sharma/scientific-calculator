import React from "react";
import { BookOpen, Calculator, ShieldCheck } from "lucide-react";

const helpTopics = [
  {
    icon: BookOpen,
    title: "Counting & Zero Rules",
    desc: "Clear answers on leading zeros, captive zeros, and trailing decimals so every digit rule makes sense.",
  },
  {
    icon: Calculator,
    title: "Rounding & Operations",
    desc: "Understand how addition, subtraction, multiplication, division, and scientific notation handle precision.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Accuracy",
    desc: "Built on IUPAC and standard STEM guidelines with 100% browser-based calculations and zero tracking.",
  },
];

export function FaqOverviewFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-8 shadow-2xs">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
              About This Help Center
            </p>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[#0a2b4b]">
              Everything you need to know about significant figures &amp; our calculator
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#607184]">
              Whether you are checking a chemistry lab measurement, verifying homework rounding, or exploring scientific notation, these answers cover our core rules, conventions, and tool behavior.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {helpTopics.map((topic) => {
              const LucideIcon = topic.icon;
              return (
                <div
                  key={topic.title}
                  className="rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                    <LucideIcon size={17} />
                  </div>
                  <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#0a2b4b]">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#607184]">
                    {topic.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
