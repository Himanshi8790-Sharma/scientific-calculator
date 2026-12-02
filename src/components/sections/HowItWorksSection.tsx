import React from "react";
import { Icon } from "../common/Icons";

const steps = [
  {
    step: "01",
    title: "Type your number",
    description:
      "Enter any whole number, decimal or scientific notation like 6.022e23.",
    icon: "hash",
  },
  {
    step: "02",
    title: "See the answer",
    description:
      "Instantly identify significant digits with clear visual highlighting.",
    icon: "spark",
  },
  {
    step: "03",
    title: "Learn why",
    description:
      "Understand every calculation through simple explanations and step-by-step logic.",
    icon: "book",
  },
];

export function HowItWorksSection() {
  return (
    // <section className="relative overflow-hidden border-y border-blue-100/60 bg-gradient-to-b from-[#f8fbfe] to-white py-14 ">
    // <section className="relative overflow-hidden border-y border-blue-100/60  py-14 ">
<section className="relative overflow-hidden border-y border-[#dce5ed] bg-[#f4f8fc] py-12 sm:py-14">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-blue-100/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sky-100/30 blur-3xl" />

      <div className="site-container relative">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow mx-auto mb-3">
            <Icon name="atom" size={12} />
            <span>HOW IT WORKS</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            Three simple steps to
            <span className="text-[#2f75bd]"> accurate results.</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
            Calculate, understand and learn significant figures effortlessly.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative mx-auto mt-8 max-w-5xl">

          {/* Connecting Line - Desktop */}
          <div className="absolute left-[16.66%] right-[16.66%] top-[31px] hidden h-[2px] bg-gradient-to-r from-[#b9d8f2] via-[#2f75bd] to-[#b9d8f2] md:block" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

            {steps.map((s, index) => (
              <div
                key={s.step}
                className="group relative flex gap-5 md:flex-col md:items-center md:text-center"
              >

                {/* Mobile Connecting Line */}
                {index !== steps.length - 1 && (
                  <div className="absolute left-[30px] top-[65px] h-[calc(100%+20px)] w-px bg-gradient-to-b from-[#2f75bd]/50 to-blue-100 md:hidden" />
                )}

                {/* Step Icon */}
                <div className="relative z-10 flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-2xl border border-[#dceaf7] bg-white text-[#2472ae] shadow-[0_4px_18px_rgba(23,79,132,0.07)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#2f75bd] group-hover:bg-[#174f84] group-hover:text-white group-hover:shadow-lg">

                  <Icon name={s.icon} size={25} />

                  {/* Step Number */}
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#174f84] text-[9px] font-bold text-white">
                    {s.step}
                  </span>
                </div>

                {/* Content */}
                <div className="pt-1 md:pt-5">

                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[2px] text-[#2f75bd]">
                    Step {s.step}
                  </span>

                  <h3 className="text-lg font-bold text-[#0a2b4b] transition-colors group-hover:text-[#2472ae]">
                    {s.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-[280px] text-sm leading-relaxed text-slate-500">
                    {s.description}
                  </p>

                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}