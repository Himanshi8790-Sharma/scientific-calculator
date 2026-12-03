import React from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";

export function RoundingIntroFold() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Visual Illustration Card */}
          <div className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-8 shadow-2xs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-2xs">
                <img
                  src="/images/about-who-we-are.jpg"
                  alt="Student practicing scientific rounding calculations"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-white p-4 shadow-2xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#185891]">
                    Precision Snapshot
                  </span>
                  <p className="mt-2 font-mono text-lg font-bold text-[#0a2b4b]">
                    45.678
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 font-mono text-xs">
                    <span className="rounded bg-[#dceeff] px-1.5 py-0.5 font-bold text-[#174f84]">
                      45.6
                    </span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">
                      7
                    </span>
                    <span className="text-slate-400">8</span>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-[#607184]">
                  4th digit is 7 (&ge; 5), so the 3rd significant digit rounds up.
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Explanation */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
              <BookOpen size={13} />
              Core Concept
            </span>

            <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              What Is Significant Figures Rounding?
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#607184]">
              Significant figures rounding simplifies numbers while keeping the
              required level of precision. It is commonly used in mathematics,
              chemistry, physics, and scientific measurements.
            </p>

            {/* Classic Example Highlight */}
            <div className="mt-6 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#15803d]">
                  Example
                </span>
                <CheckCircle2 size={16} className="text-[#159765]" />
              </div>

              <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
                45.678 &rarr; 45.7
              </p>

              <p className="mt-1 text-xs sm:text-sm text-[#166534]">
                Rounded to 3 significant figures
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
