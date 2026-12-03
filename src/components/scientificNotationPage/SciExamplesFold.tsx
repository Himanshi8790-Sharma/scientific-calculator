import React from "react";
import { ArrowDown } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const moreExamples = [
  { standard: "72,000", scientific: "7.2 × 10⁴" },
  { standard: "890,000", scientific: "8.9 × 10⁵" },
  { standard: "0.0056", scientific: "5.6 × 10⁻³" },
  { standard: "0.00045", scientific: "4.5 × 10⁻⁴" },
];

export function SciExamplesFold() {
  const scrollToSteps = () => {
    document.getElementById("sci-steps")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[#f8fbfe] px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-9 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Scientific Notation Examples
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#607184]">
            Scientific notation can represent both large and small numbers. Here
            are some simple examples to help you understand how it works.
          </p>
        </div> */}

        <SectionHeading
          badge="Scientific Notation Examples"
          title="Scientific Notation Examples"
          description="Scientific notation can represent both large and small numbers. Here
            are some simple examples to help you understand how it works."
        />
        

        {/* Large vs Small Highlight Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs">
            <span className="inline-block rounded-full border border-emerald-200 bg-[#e2f9ea] px-3 py-0.5 text-xs font-semibold text-[#15803d]">
              Large Number
            </span>
            <p className="mt-4 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              4500000
            </p>
            <div className="my-4 border-t border-slate-100" />
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
              4.5 × 10⁶
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#607184]">
              Decimal moves 6 places left.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs">
            <span className="inline-block rounded-full border border-blue-200 bg-[#edf5fc] px-3 py-0.5 text-xs font-semibold text-[#174f84]">
              Small Number
            </span>
            <p className="mt-4 font-mono text-2xl sm:text-3xl font-bold text-[#0a2b4b]">
              0.00032
            </p>
            <div className="my-4 border-t border-slate-100" />
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#174f84]">
              3.2 × 10⁻⁴
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#607184]">
              Decimal moves 4 places right.
            </p>
          </div>
        </div>

        {/* More Examples Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-2xs">
          <div className="border-b border-[#e4ebf2] bg-[#f4f8fc] px-5 py-3.5">
            <h3 className="text-sm sm:text-base font-bold text-[#0a2b4b]">
              More Examples
            </h3>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="grid grid-cols-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#607184]">
              <span>Standard Form</span>
              <span>Scientific Notation</span>
            </div>
            {moreExamples.map((row) => (
              <div
                key={row.standard}
                className="grid grid-cols-2 items-center px-5 py-3.5 text-sm font-mono transition hover:bg-[#f8fbfe]"
              >
                <span className="font-semibold text-[#0a2b4b]">
                  {row.standard}
                </span>
                <span className="font-bold text-[#174f84]">
                  {row.scientific}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToSteps}
          className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2472ae] hover:text-[#174f84]"
        >
          <span>Want to understand more? Explore the solved examples</span>
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
  );
}
