import React from "react";
import { BookOpen, Calculator, Eye, GraduationCap } from "lucide-react";

const missionPillars = [
  {
    icon: BookOpen,
    title: "Make Learning Easier",
    desc: "Explain difficult rules in simple language.",
  },
  {
    icon: Calculator,
    title: "Simplify Calculations",
    desc: "Help users check numerical results.",
  },
  {
    icon: GraduationCap,
    title: "Support Students",
    desc: "Provide examples for study and practice.",
  },
  {
    icon: Eye,
    title: "Encourage Clarity",
    desc: "Show the rules behind the result.",
  },
];

export function AboutMissionFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Highlight Mission Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] p-6 sm:p-10 text-white shadow-md">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-blue-100">
            Our Mission
          </span>

          <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">
            Making Numerical Precision Simple for Everyone
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-blue-100/85">
            Our mission is to make significant figures easier to calculate and
            understand through accessible tools, straightforward explanations
            and useful educational content.
          </p>
        </div>

        {/* 2x2 Mission Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {missionPillars.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                  <LucideIcon size={18} />
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
