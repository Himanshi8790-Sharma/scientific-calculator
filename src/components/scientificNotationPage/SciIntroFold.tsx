import React from "react";

const parts = [
  { value: "4.5", label: "Coefficient", hint: "Between 1 and 10" },
  { value: "10", label: "Base", hint: "Power of ten" },
  { value: "6", label: "Exponent", hint: "Places decimal moved" },
];

export function SciIntroFold() {
  return (
    <section id="what-is-sci" className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-10 shadow-2xs">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            What Is Scientific Notation?
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#607184]">
            Scientific notation is a simple way to write very large or very
            small numbers using powers of 10. Instead of writing many zeros, you
            can express a number in a shorter and easier format.
          </p>

          {/* Equation Showcase */}
          <div className="mt-7 rounded-2xl border border-[#dce5ed] bg-white px-6 py-7 text-center shadow-2xs">
            <p className="font-mono text-2xl sm:text-4xl font-bold tracking-tight text-[#0a2b4b]">
              4,500,000 ={" "}
              <span className="text-[#174f84]">4.5 × 10⁶</span>
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#607184]">
              A large number written in scientific notation
            </p>
          </div>

          <p className="mt-7 text-sm sm:text-base font-semibold text-[#102e50]">
            Every scientific notation number has three parts:
          </p>

          {/* Three Parts Grid */}
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {parts.map((part) => (
              <div
                key={part.label}
                className="rounded-2xl border border-[#dce5ed] bg-white p-5 text-center shadow-2xs"
              >
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#174f84]">
                  {part.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0a2b4b]">
                  {part.label}
                </p>
                <p className="mt-0.5 text-xs text-[#607184]">{part.hint}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
