import React from "react";
import { Icon } from "../common/Icons";

export default function CalculationInfo() {
  return (
    <section className="relative overflow-hidden border-b border-[#dce5ed] bg-gradient-to-b from-white via-[#f8fbfe] to-[#edf5fc]/50 py-10 sm:py-12">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-blue-100/40 blur-[90px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-64 w-64 rounded-full bg-sky-100/40 blur-[90px]" />

      <div className="site-container relative z-10">

        {/* Section Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <div className="eyebrow mx-auto mb-3">
            <Icon name="atom" size={13} />
            <span>LEARN MORE</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-4xl">
            Significant figures and{" "}
            <span className="bg-gradient-to-r from-[#174f84] to-[#2f75bd] bg-clip-text text-transparent">
              measurement precision, explained
            </span>
          </h2>
        </div>

        {/* Scrollable Inner Box */}
        <div className="max-h-[460px] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 lg:p-6">

          <div className="space-y-4">

            {/* Accordion 1 */}
            <article className="rounded-xl border border-slate-200/80 bg-[#f8fbfe] px-5 py-5 transition-all duration-300 hover:shadow-sm sm:px-7 sm:py-6">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                  <Icon name="clock" size={21} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#0a2b4b] sm:text-xl">
                  What does a sig fig count tell you?
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  All measurements are subject to limits. A ruler marked in
                  millimetres cannot reveal a thousandth of a millimetre. The
                  sig fig calculator counts the digits that reflect what your
                  instrument truly measured, plus one estimated digit.
                </p>

                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Everything else, like placeholder zeros, is just position.
                  Knowing the count tells you how much trust a number deserves.
                </p>
              </div>
            </article>

            {/* Accordion 2 */}
            <article className="rounded-xl border border-slate-200/80 bg-[#f8fbfe] px-5 py-5 transition-all duration-300 hover:shadow-sm sm:px-7 sm:py-6">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                  <Icon name="calculator" size={21} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#0a2b4b] sm:text-xl">
                  How do the rules change by operation?
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Multiplication and division give an answer with the same
                  number of significant figures as the least specified number.
                  The answer to adding and subtracting gives the fewest decimal
                  places as the number.
                </p>

                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  One of the most frequently observed errors in the lab is
                  mixing the two up. This is very useful for working with the
                  Significant Digits Calculator, which automatically applies the
                  appropriate rule to the calculation.
                </p>
              </div>
            </article>

            {/* Accordion 3 */}
            <article className="rounded-xl border border-slate-200/80 bg-[#f8fbfe] px-5 py-5 transition-all duration-300 hover:shadow-sm sm:px-7 sm:py-6">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                  <Icon name="book" size={21} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#0a2b4b] sm:text-xl">
                  Who is this tool for?
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Students take advantage of it to look over assignments and
                  study for tests. It is used to show teachers rules in real
                  time in the classroom.
                </p>

                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  It is used by lab technicians and researchers when reporting
                  results without being too certain. If you need to use measured
                  values, then this is the tool for you.
                </p>
              </div>
            </article>

            {/* Accordion 4 */}
            <article className="rounded-xl border border-slate-200/80 bg-[#f8fbfe] px-5 py-5 transition-all duration-300 hover:shadow-sm sm:px-7 sm:py-6">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891]">
                  <Icon name="shield" size={21} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#0a2b4b] sm:text-xl">
                  Why does precision matter?
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  A result like 12.3456 from data measured to two digits looks
                  impressive but misleads. Reporting the right number of digits
                  is honest, and it keeps results comparable across experiments
                  and reports.
                </p>
              </div>
            </article>

          </div>
        </div>
      </div>
    </section>
  );
}
