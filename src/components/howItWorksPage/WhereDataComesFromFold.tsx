import React from "react";
import { BookMarked, Code2, Database, Scale } from "lucide-react";

const dataSources = [
  {
    icon: Scale,
    title: "IUPAC & Metrology Conventions",
    detail:
      "Counting rules for leading, captive, trailing decimal, and ambiguous integer zeros follow established international measurement uncertainty standards.",
    badge: "Standards",
  },
  {
    icon: BookMarked,
    title: "Academic Chemistry & Physics Curricula",
    detail:
      "Half-up rounding (≥ 5 rounds up) and operation limits match high-school AP, IB, and university laboratory manuals such as OpenStax.",
    badge: "Pedagogy",
  },
  {
    icon: Code2,
    title: "Exact Client-Side String Parsing",
    detail:
      "Numbers are evaluated directly from your input characters rather than raw binary floats, preventing premature stripping of trailing zeros like 0.004560.",
    badge: "Engine",
  },
];

export function WhereDataComesFromFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left Narrative */}
          <div data-gsap="reveal">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#185891]">
              <Database size={13} />
              Source &amp; Methodology
            </span>

            <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              Where Does Our Data Come From?
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#607184]">
              SigFigLab does not rely on external APIs, pre-cached lookup
              tables, or opaque AI guesses. Every answer is computed fresh in
              real time directly from the exact characters you type.
            </p>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#185891]">
                Zero External Dependencies
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                Because JavaScript&apos;s standard <code className="font-mono text-[#0a2b4b]">Number</code>{" "}
                type drops trailing zeros (turning <code className="font-mono text-[#0a2b4b]">12.300</code>{" "}
                into <code className="font-mono text-[#0a2b4b]">12.3</code>), our parser inspects the raw numeric string first before performing arithmetic.
              </p>
            </div>
          </div>

          {/* Right Layered Ledger List */}
          <div
            data-gsap="stagger-group"
            className="divide-y divide-[#e4ebf2] overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-2xs"
          >
            {dataSources.map((source) => {
              const LucideIcon = source.icon;
              return (
                <div
                  key={source.title}
                  data-gsap-item="card"
                  className="flex items-start gap-4 p-5 sm:p-6 transition hover:bg-[#fbfdff]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf5fc] text-[#174f84]">
                    <LucideIcon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#0a2b4b]">
                        {source.title}
                      </h3>
                      <span className="rounded-full bg-[#f4f8fc] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#185891] border border-[#dce5ed]">
                        {source.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                      {source.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
