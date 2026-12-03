import React from "react";

const steps = [
  {
    step: "1",
    title: "Identify Significant Digits",
    highlight: "45.678",
    detail: "Select the first three meaningful digits: 4, 5, 6.",
    accent: "text-[#0a2b4b] bg-[#f4f8fc] border-[#dce5ed]",
  },
  {
    step: "2",
    title: "Check the Next Digit",
    highlight: "7",
    detail: "Since 7 is greater than or equal to 5, increase the last selected digit.",
    accent: "text-amber-800 bg-amber-50 border-amber-200",
  },
  {
    step: "3",
    title: "Write the Final Answer",
    highlight: "45.7",
    detail: "Final result – 3 significant figures",
    accent: "text-[#15803d] bg-[#effaf3] border-[#c6f0d3]",
  },
];

export function RoundingStepsFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            Step-by-Step Method
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            How to Round to Significant Figures
          </h2>
        </div>

        {/* 3-Column Classic Progression */}
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#174f84] text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0a2b4b]">
                    {item.title}
                  </h3>
                </div>

                <div
                  className={`mt-5 rounded-xl border px-4 py-3 font-mono text-2xl sm:text-3xl font-bold ${item.accent}`}
                >
                  {item.highlight}
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#607184]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
