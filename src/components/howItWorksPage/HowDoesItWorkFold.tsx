import React from "react";
import { ArrowRight, CheckSquare, FileInput, Layers, ListChecks } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const workflowStages = [
  {
    step: "01",
    icon: FileInput,
    title: "Read the Input",
    desc: "The calculator cleans up the number or mathematical expression you enter and prepares it for accurate calculation.",
    tag: "Parser",
  },
  {
    step: "02",
    icon: Layers,
    title: "Identify Significant Digits",
    desc: "Identifies relevant significant numbers and identifies where zeros are significant.",
    tag: "Analyzer",
  },
  {
    step: "03",
    icon: CheckSquare,
    title: "Calculate with Precision",
    desc: "Uses the right significant figure rules to find the correct answer to each calculation.",
    tag: "Engine",
  },
  {
    step: "04",
    icon: ListChecks,
    title: "Present the Final Answer",
    desc: "Shows calculated values with convenient presentation and information about the numerical precision.",
    tag: "Output",
  },
];

export function HowDoesItWorkFold() {
  return (
    <section
      id="how-does-it-work"
      className="bg-white px-4 py-10 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        {/* <div className="mb-10 max-w-2xl" data-gsap="reveal">
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            Core Architecture
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How Does It Work?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Every calculation runs through a four-stage precision pipeline
            inside your browser in milliseconds.
          </p>
        </div> */}


        <SectionHeading
                            badge="PRECISION PROCESS"
                            title="Input – Process – Answer: The Process Explained"
                            description="Each number follows a logical calculation pathway, resulting in correct calculations, rounding to a consistent level, and explanations that are easy to understand."
                          />

        {/* Connected 4-Stage Pipeline */}
        <div
          data-gsap="stagger-group"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {workflowStages.map((stage, idx) => {
            const LucideIcon = stage.icon;
            return (
              <div
                key={stage.step}
                data-gsap-item="card"
                className="relative flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-blue-100 text-[#174f84] shadow-2xs">
                      <LucideIcon size={18} />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#2f75bd]">
                      STEP {stage.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base sm:text-lg font-bold text-[#0a2b4b]">
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#607184]">
                    {stage.desc}
                  </p>
                </div>

                {/* <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3">
                  <span className="rounded-md bg-[#edf5fc] px-2.5 py-0.5 text-[11px] font-semibold text-[#185891]">
                    {stage.tag}
                  </span>
                  {idx < workflowStages.length - 1 && (
                    <ArrowRight
                      size={15}
                      className="hidden lg:block text-[#8da2b5]"
                    />
                  )}
                </div> */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
