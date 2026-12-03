import React from "react";
import { ArrowUpRight, CheckCircle2, FileText, MessageSquare, RefreshCw, Target } from "lucide-react";

const principles = [
  {
    icon: CheckCircle2,
    color: "text-[#159765] bg-[#effaf3] border-[#c6f0d3]",
    title: "Established Mathematical Rules",
    desc: "Our explanations are based on commonly taught significant figure conventions.",
  },
  {
    icon: FileText,
    color: "text-[#174f84] bg-[#edf5fc] border-blue-100",
    title: "Clear Explanations",
    desc: "We aim to explain how a result is reached, not just display an answer.",
  },
  {
    icon: RefreshCw,
    color: "text-[#159765] bg-[#effaf3] border-[#c6f0d3]",
    title: "Content Improvements",
    desc: "We work to review and improve explanations when corrections or updates are needed.",
  },
  {
    icon: MessageSquare,
    color: "text-[#174f84] bg-[#edf5fc] border-blue-100",
    title: "User Feedback",
    desc: "Feedback helps us identify confusing explanations and opportunities to improve.",
  },
];

export function AboutAccuracyApproachFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
  <div className="mx-auto max-w-6xl">
    {/* Section Heading */}
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm">
        <Target size={14} />
        Our Approach
      </span>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-5xl">
        Our Approach to Accuracy and Clarity
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base">
        We aim to make our tools and educational content clear, consistent
        and useful.
      </p>
    </div>

    {/* Principles */}
    <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-sm sm:rounded-3xl">
      {principles.map((item, index) => {
        const LucideIcon = item.icon;

        return (
          <div
            key={item.title}
            className={`group relative flex flex-col gap-4 p-5 transition-colors duration-300 hover:bg-[#f8fbfe] sm:flex-row sm:items-center sm:gap-6 sm:p-7 lg:px-9 ${
              index !== 0 ? "border-t border-[#e4ebf2]" : ""
            }`}
          >
            {/* Number */}
            <span className="text-xs font-bold tracking-widest text-[#a3b5c6] sm:w-10">
              0{index + 1}
            </span>

            {/* Icon */}
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-105 group-hover:shadow-sm ${item.color}`}
            >
              <LucideIcon size={21} strokeWidth={1.8} />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-[#0a2b4b] transition-colors duration-300 group-hover:text-[#185891] sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-[#607184]">
                {item.desc}
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e4ebf2] text-[#2f75bd] transition-all duration-300 group-hover:border-[#2f75bd] group-hover:bg-[#185891] group-hover:text-white sm:flex">
              <ArrowUpRight size={17} />
            </div>
          </div>
        );
      })}
    </div>

    {/* Bottom Note */}
    <div className="mt-7 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
      <CheckCircle2 size={17} className="shrink-0 text-[#2f75bd]" />
      <p className="text-xs leading-6 text-[#607184] sm:text-sm">
        Every detail is designed to make learning more accurate and easier to understand.
      </p>
    </div>
  </div>
</section>
  );
}
