// import React from "react";
// import { ArrowRight, Calculator, BookOpen, Sparkles } from "lucide-react";

// export default function ContactCalculatorInfo() {
//   return (
//     <section className="site-container pt-8 ">
//       <div className="relative overflow-hidden rounded-2xl border border-[#dce5ed] bg-gradient-to-br from-[#f0f6fc] via-white to-[#eaf3fb] px-6 py-8 sm:px-9 sm:py-9">
//         <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
//           <div className="max-w-2xl">
//             <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-3 py-1.5 text-xs font-semibold text-[#174f84]">
//               <Sparkles size={14} />
//               Learn & Calculate
//             </span>

//             <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl">
//               Need Help with Significant Figures?
//             </h2>

//             <p className="mt-3 text-sm leading-6 text-[#607184] sm:text-base">
//               Explore significant figure rules, understand rounding methods,
//               and solve calculations easily with our free scientific calculator.
//             </p>
//           </div>

//           <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
//             <a
//               href="/home"
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174f84] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0a2b4b]"
//             >
//               <Calculator size={17} />
//               Open Calculator
//               <ArrowRight size={16} />
//             </a>

//             <a
//               href="/guides"
//               className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce5ed] bg-white px-5 py-3 text-sm font-semibold text-[#174f84] transition-all duration-300 hover:border-[#174f84]"
//             >
//               <BookOpen size={17} />
//               Explore Guides
//             </a>
//           </div>
//         </div>

//         <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#dcecf9] opacity-60 blur-3xl" />
//       </div>
//     </section>
//   );
// }
import React from "react";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";

export default function ContactCalculatorInfo() {
  return (
    <section className="site-container pt-7 sm:pt-8">
      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#091f38] via-[#0d3457] to-[#174f84] px-5 py-7 shadow-lg sm:px-8 sm:py-9 lg:px-10">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#3d86c5]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#2f75bd]/20 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:gap-8 md:text-left">

          {/* Content */}
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#d5eaff]">
              <Sparkles size={14} />
              Learn & Calculate
            </span>

            <h2 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
              Make Significant Figures Easier
            </h2>

            <p className="mt-2.5 text-sm leading-6 text-[#d1e1f0] sm:text-base">
              Understand significant figure rules, practice rounding, and
              solve calculations step by step with our free online calculator.
            </p>
          </div>

          {/* CTA Button */}
          <div className="w-full shrink-0 md:w-auto">
            <a
              href="/home"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#0a2b4b] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#eaf3fb] hover:shadow-xl sm:w-auto sm:px-6"
            >
              <Calculator size={18} />
              <span>Try the Calculator</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
