import React from "react";

const SignificantFiguresGuide = () => {
  const explanations = [
    {
      label: "Leading Zeros",
      description: "Not significant",
      color: "#E5A12A",
      bg: "bg-amber-50",
      border: "border-amber-200",
      value: "0.00",
    },
    {
      label: "Non-Zero Digits",
      description: "Always significant",
      color: "#2F75BD",
      bg: "bg-blue-50",
      border: "border-blue-200",
      value: "3, 7",
    },
    {
      label: "Middle Zero",
      description: "Always significant",
      color: "#9270D5",
      bg: "bg-purple-50",
      border: "border-purple-200",
      value: "0",
    },
    {
      label: "Trailing Zero",
      description: "Significant after decimal",
      color: "#239B76",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      value: "0",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2f75bd]">
            SIGNIFICANT FIGURES GUIDE
          </span>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            Understand Which Digits Matter
          </h2>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            See how different digits affect significant figures.
          </p>
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#dce7f1] bg-[#f5f9fd] p-5 sm:p-8 lg:p-10">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-100/40 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

            {/* Left: Number Visualization */}
            <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(16,46,80,0.05)] sm:p-8">

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Number Breakdown
                </span>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-600">
                  EXAMPLE 01
                </span>
              </div>

              {/* Number */}
              <div className="my-12 flex items-center justify-center whitespace-nowrap font-mono text-[clamp(2.3rem,7vw,4.8rem)] font-extrabold tracking-[-0.07em] sm:my-14">

                <span className="text-amber-500">0.00</span>

                <span className="relative text-[#2f75bd]">
                  3
                  <span className="absolute -bottom-3 left-1/2 h-1.5 w-full -translate-x-1/2 rounded-full bg-[#2f75bd]" />
                </span>

                <span className="relative text-purple-500">
                  0
                  <span className="absolute -bottom-3 left-1/2 h-1.5 w-full -translate-x-1/2 rounded-full bg-purple-400" />
                </span>

                <span className="relative text-[#2f75bd]">
                  7
                  <span className="absolute -bottom-3 left-1/2 h-1.5 w-full -translate-x-1/2 rounded-full bg-[#2f75bd]" />
                </span>

                <span className="relative text-emerald-500">
                  0
                  <span className="absolute -bottom-3 left-1/2 h-1.5 w-full -translate-x-1/2 rounded-full bg-emerald-500" />
                </span>

              </div>

              {/* Result */}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0a2b4b] px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs text-blue-200">
                    Significant Figures
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Total Count
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-2xl font-extrabold text-white">
                  4
                </div>
              </div>

            </div>

            {/* Right: Explanations */}
            <div>
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2f75bd]">
                  DIGIT IDENTIFICATION
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#0a2b4b]">
                  What Each Digit Means
                </h3>
              </div>

              <div className="space-y-3">
                {explanations.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between gap-3 rounded-xl border ${item.border} ${item.bg} p-4 transition-all duration-300 hover:translate-x-1`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />

                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-[#142c44]">
                          {item.label}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-lg bg-white/80 px-3 py-2 font-mono text-sm font-bold"
                      style={{ color: item.color }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SignificantFiguresGuide;