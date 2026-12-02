import React from "react";

const SignificantFiguresGuide = () => {
  return (
    // <section className=" px-4 py-12 sm:px-6">
    <section className="relative overflow-hidden bg-white px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">

        {/* Section Header */}
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2f75bd]">
            SIGNIFICANT FIGURES GUIDE
          </span>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            Understand Which Digits Matter
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Learn how leading, middle and trailing zeros affect the number of significant figures.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-[0_12px_40px_rgba(16,46,80,0.06)]">

          {/* Number Illustration */}
          <div className="relative mx-4 my-5 rounded-2xl bg-gradient-to-br from-[#edf5fc] to-[#f7faff] px-4 py-10 sm:mx-8 sm:my-8 sm:px-8 sm:py-12">

            <div className="mx-auto max-w-2xl">

              {/* Top Explanation */}
              <div className="mb-5 flex justify-center gap-10 sm:gap-20">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-8 w-px bg-amber-500 sm:h-10" />
                  <p className="text-xs font-bold text-amber-600 sm:text-sm">
                    Leading Zeros
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Not significant
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto mb-2 h-8 w-px bg-[#2f75bd] sm:h-10" />
                  <p className="text-xs font-bold text-[#2f75bd] sm:text-sm">
                    Non-Zero Digits
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Always significant
                  </p>
                </div>
              </div>

              {/* Main Number */}
              <div className="flex items-center justify-center gap-0.5 rounded-2xl border border-white bg-white/80 py-6 shadow-sm sm:py-9">
                <span className="font-mono text-4xl font-bold tracking-tight text-amber-500 sm:text-6xl md:text-7xl">
                  0.00
                </span>

                <span className="rounded-lg border-b-4 border-[#2f75bd] bg-blue-50 px-1 font-mono text-4xl font-bold text-[#2f75bd] sm:text-6xl md:text-7xl">
                  3
                </span>

                <span className="rounded-lg border-b-4 border-purple-400 bg-purple-50 px-1 font-mono text-4xl font-bold text-purple-600 sm:text-6xl md:text-7xl">
                  0
                </span>

                <span className="rounded-lg border-b-4 border-[#2f75bd] bg-blue-50 px-1 font-mono text-4xl font-bold text-[#2f75bd] sm:text-6xl md:text-7xl">
                  7
                </span>

                <span className="rounded-lg border-b-4 border-emerald-500 bg-emerald-50 px-1 font-mono text-4xl font-bold text-emerald-600 sm:text-6xl md:text-7xl">
                  0
                </span>
              </div>

              {/* Bottom Explanation */}
              <div className="mt-5 grid grid-cols-2 gap-4 sm:mt-7 sm:grid-cols-3">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-7 w-px bg-purple-400 sm:h-9" />
                  <p className="text-xs font-bold text-purple-600 sm:text-sm">
                    Middle Zero
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Significant
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto mb-2 h-7 w-px bg-emerald-500 sm:h-9" />
                  <p className="text-xs font-bold text-emerald-600 sm:text-sm">
                    Trailing Zero
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Significant
                  </p>
                </div>

                <div className="col-span-2 flex items-center justify-center sm:col-span-1">
                  <div className="rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-center shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Total Count
                    </p>
                    <p className="text-xl font-extrabold text-[#174f84]">
                      4 Significant Figures
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legend */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 pb-7 sm:gap-x-9">
            {[
              { color: "bg-amber-500", label: "Leading Zeros" },
              { color: "bg-[#2f75bd]", label: "Non-Zero Digits" },
              { color: "bg-purple-500", label: "Middle Zeros" },
              { color: "bg-emerald-500", label: "Trailing Zeros" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                <span className="text-xs font-medium text-slate-600">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default SignificantFiguresGuide;