import React from "react";
import { CheckCircle2, FileText, MessageSquare, RefreshCw } from "lucide-react";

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
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Our Approach to Accuracy and Clarity
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            We aim to make our tools and educational content clear, consistent
            and useful.
          </p>
        </div>

        <div className="divide-y divide-[#e4ebf2] overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-2xs">
          {principles.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div key={item.title} className="p-5 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${item.color}`}
                  >
                    <LucideIcon size={18} />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0a2b4b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#607184]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
