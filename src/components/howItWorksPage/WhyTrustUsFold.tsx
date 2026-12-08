import React from "react";
import { Award, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const trustPillars = [
  {
    icon: Award,
    metric: "100%",
    metricLabel: "CALCULATION FOCUS",
    title: "Consistent Calculation Logic",
    desc: "Use mathematical conventions and structure to important numbers, decimal places and rounding in an unambiguous way for numerical results.",
  },
  {
    icon: Lock,
    metric: "0 KB",
    metricLabel: "DATA UPLOADS",
    title: "Privacy-Focused Experience",
    desc: "Calculate without uploading the numbers to an external server - just do it in your own browser!",
  },
  {
    icon: ShieldCheck,
    metric: "5",
    metricLabel: "CALCULATION MODES",
    title: "Multiple Precision Functions",
    desc: "Access significant figures, counting, rounding, arithmetic and scientific notation in one convenient calculator.",
  },
];

export function WhyTrustUsFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col md:flex-row md:items-end justify-between gap-4" data-gsap="reveal">
          {/* <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#effaf3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#15803d]">
              <CheckCircle2 size={13} />
              Verified &amp; Transparent
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              Why Can You Trust Us?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#607184]">
              Designed for accuracy, mathematical rigor, and complete user privacy.
            </p>
          </div> */}


          <SectionHeading
                    badge="BUILT FOR ACCURACY & SIMPLICITY"
                    title="Precision that you can trust!"
                    description="Accurate calculation experience, clear results and secure processing."
                  />
        </div>

        <div data-gsap="stagger-group" className="grid gap-5 md:grid-cols-3">
          {trustPillars.map((pillar) => {
            const LucideIcon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-gsap-item="card"
                className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-blue-100 text-[#174f84]">
                    <LucideIcon size={19} />
                  </span>
                  <div className="text-right">
                    <p className="font-mono text-xl font-bold text-[#174f84]">
                      {pillar.metric}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#607184]">
                      {pillar.metricLabel}
                    </p>
                  </div>
                </div>

                <h3 className="mt-5 text-base sm:text-lg font-bold text-[#0a2b4b]">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
