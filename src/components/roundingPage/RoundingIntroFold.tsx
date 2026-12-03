// import React from "react";
// import { BookOpen, CheckCircle2 } from "lucide-react";

// export function RoundingIntroFold() {
//   return (
//     <section className="bg-white px-4 py-12 sm:px-6 ">
//       <div className="mx-auto max-w-6xl">
//         <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
//           {/* Left Visual Illustration Card */}
//           <div className="rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-6 sm:p-8 shadow-2xs">
//             <div className="grid gap-4 sm:grid-cols-2">
//               <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-2xs">
//                 <img
//                   src="/images/about-who-we-are.jpg"
//                   alt="Student practicing scientific rounding calculations"
//                   className="aspect-[4/3] w-full object-cover"
//                   loading="lazy"
//                 />
//               </div>

//               <div className="flex flex-col justify-between rounded-2xl border border-[#dce5ed] bg-white p-4 shadow-2xs">
//                 <div>
//                   <span className="text-[10px] font-bold uppercase tracking-wider text-[#185891]">
//                     Precision Snapshot
//                   </span>
//                   <p className="mt-2 font-mono text-lg font-bold text-[#0a2b4b]">
//                     45.678
//                   </p>
//                   <div className="mt-2 flex items-center gap-1.5 font-mono text-xs">
//                     <span className="rounded bg-[#dceeff] px-1.5 py-0.5 font-bold text-[#174f84]">
//                       45.6
//                     </span>
//                     <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">
//                       7
//                     </span>
//                     <span className="text-slate-400">8</span>
//                   </div>
//                 </div>
//                 <p className="mt-3 text-[11px] leading-relaxed text-[#607184]">
//                   4th digit is 7 (&ge; 5), so the 3rd significant digit rounds up.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Right Editorial Explanation */}
//           <div>
//             <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
//               <BookOpen size={13} />
//               Core Concept
//             </span>

//             <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
//               What Is Significant Figures Rounding?
//             </h2>

//             <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#607184]">
//               Significant figures rounding simplifies numbers while keeping the
//               required level of precision. It is commonly used in mathematics,
//               chemistry, physics, and scientific measurements.
//             </p>

//             {/* Classic Example Highlight */}
//             <div className="mt-6 rounded-2xl border border-[#c6f0d3] bg-[#effaf3] p-5">
//               <div className="flex items-center justify-between gap-2">
//                 <span className="text-xs font-semibold uppercase tracking-wider text-[#15803d]">
//                   Example
//                 </span>
//                 <CheckCircle2 size={16} className="text-[#159765]" />
//               </div>

//               <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold text-[#15803d]">
//                 45.678 &rarr; 45.7
//               </p>

//               <p className="mt-1 text-xs sm:text-sm text-[#166534]">
//                 Rounded to 3 significant figures
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import {
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Target,
} from "lucide-react";

export function RoundingIntroFold() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 ">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left: Rounding Visual */}
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-24 w-24 rounded-full bg-[#edf5fc] blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#dce5ed] bg-[#f8fbfe] p-5 shadow-sm sm:p-7">

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#dce5ed] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6f1fb] text-[#185891]">
                    <Target size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0a2b4b]">
                      Rounding Breakdown
                    </p>
                    <p className="text-[11px] text-[#7890a8]">
                      Step-by-step illustration
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#cfe2f4] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#185891]">
                  3 Significant Figures
                </span>
              </div>

              {/* Original Number */}
              <div className="mt-6 rounded-2xl border border-[#dce5ed] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7890a8]">
                  Original Number
                </p>

                <div className="mt-4 flex items-center justify-center gap-1 font-mono text-3xl font-bold tracking-wide sm:text-4xl">
                  <span className="text-[#174f84]">45.6</span>
                  <span className="rounded-lg bg-amber-100 px-1.5 py-1 text-amber-700">
                    7
                  </span>
                  <span className="text-[#a0adba]">8</span>
                </div>

                <div className="mt-4 flex justify-center gap-5 text-[10px] font-semibold sm:gap-8">
                  <span className="text-[#174f84]">Kept Digits</span>
                  <span className="text-amber-700">Decision Digit</span>
                  <span className="text-[#8a9aaa]">Next Digit</span>
                </div>
              </div>

              {/* Process */}
              <div className="my-5 flex items-center justify-center gap-3">
                <div className="h-px flex-1 bg-[#dce5ed]" />
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dce5ed] bg-white text-[#2f75bd]">
                  <ArrowRight size={17} />
                </div>
                <div className="h-px flex-1 bg-[#dce5ed]" />
              </div>

              {/* Final Result */}
              <div className="rounded-2xl border border-[#b9dfc8] bg-[#effaf3] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
                    Final Result
                  </p>
                  <CheckCircle2 size={18} className="text-[#16a34a]" />
                </div>

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="font-mono text-3xl font-bold text-[#15803d] sm:text-4xl">
                    45.7
                  </span>
                  <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#15803d]">
                    Rounded Up
                  </span>
                </div>

                <p className="mt-2 text-center text-xs text-[#477b59]">
                  7 is greater than 5, so the last retained digit increases by 1.
                </p>
              </div>

              {/* Bottom Note */}
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#eaf3fb] p-3.5">
                <Lightbulb size={17} className="mt-0.5 shrink-0 text-[#2f75bd]" />
                <p className="text-xs leading-relaxed text-[#385d7e]">
                  The first three significant digits are retained. The next
                  digit determines whether rounding is needed.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Introduction */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-[#f8fbfe] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#185891]">
              <BookOpen size={15} />
              Rounding Basics
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#0a2b4b] sm:text-4xl">
              What Is Significant Figures{" "}
              <span className="text-[#2f75bd]">Rounding?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base lg:mx-0">
              Significant figures rounding helps simplify numerical values
              while preserving their measurement precision. It ensures that
              results remain accurate and meaningful in scientific calculations.
            </p>

            {/* Key Points */}
            <div className="mt-7 space-y-4 text-left">
              {[
                {
                  title: "Preserves Precision",
                  desc: "Keeps only the required significant digits in a number.",
                },
                {
                  title: "Follows Simple Rules",
                  desc: "Uses the next digit to decide whether to round up or down.",
                },
                {
                  title: "Useful in Science",
                  desc: "Helps express accurate measurements in mathematics, chemistry, and physics.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5fc] text-xs font-bold text-[#2f75bd]">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#0a2b4b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-[#607184] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}