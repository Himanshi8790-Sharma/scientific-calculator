import React from "react";
import {
  ShieldCheck,
  ScanSearch,
  BookOpen,
  Zap,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: ScanSearch,
    title: "All-in-One Calculator",
    description:
      "Count, round and calculate significant figures without switching between different tools.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Precision Made Simple",
    description:
      "Apply significant figure rules and get results based on the precision of your numbers.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Understand Every Step",
    description:
      "Explore clear explanations to understand how each result is calculated.",
  },
  {
    number: "04",
    icon: Zap,
    title: "Quick & Easy Experience",
    description:
      "Get your calculations done with a simple, intuitive and responsive interface.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    // <section className="relative overflow-hidden bg-[#f4f8fc] px-4 py-12 sm:px-6 lg:px-8 ">
   <section className="relative overflow-hidden bg-[#f4f8fc] px-4 py-10 sm:px-6 lg:px-8 sm:py-12">
   <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2f75bd]">
            <FlaskConical size={14} />
            Why SigFigLab
          </span>

          <h2 className="mt-3 text-2xl font-extrabold text-[#102e50] sm:text-3xl lg:text-4xl">
            Why Choose <span className="text-[#2f75bd]">SigFigLab?</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#607184]">
            Everything you need to calculate, understand and master
            significant figures in one place.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#102e50] p-6 sm:p-7">

            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[30px] border-white/[0.04]" />

            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#8ec5ff]">
                <FlaskConical size={21} />
              </div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                See the difference
              </p>

              <h3 className="mt-2 max-w-sm text-2xl font-bold leading-snug text-white">
                Every Digit Has a Story.
                <span className="block text-[#75baff]">Understand It.</span>
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-blue-100/70">
                Discover which digits matter and why precision makes
                a difference in scientific calculations.
              </p>
            </div>

            {/* Example */}
            <div className="relative mt-7 rounded-xl border border-white/10 bg-white/[0.08] p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs text-blue-100/70">
                  Significant Figures Example
                </span>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                  Example
                </span>
              </div>

              <div className="flex items-center font-mono text-3xl font-bold tracking-wider sm:text-4xl">
                <span className="text-blue-200/40">0.00</span>
                <span className="rounded-md bg-[#2f75bd] px-1.5 py-1 text-white">
                  4560
                </span>
              </div>

              <div className="mt-4 flex gap-8 border-t border-white/10 pt-4">
                <div>
                  <p className="text-xl font-bold text-white">4</p>
                  <p className="mt-1 text-[10px] text-blue-100/60">
                    Significant Figures
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-white">6</p>
                  <p className="mt-1 text-[10px] text-blue-100/60">
                    Decimal Places
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-4 flex items-center gap-2 text-xs text-blue-100/70">
              <CheckCircle2 size={15} className="text-emerald-300" />
              Learn the rules behind every calculation.
            </div>
          </div>

          {/* Right Features */}
          <div className="flex flex-col gap-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="group flex items-center gap-4 rounded-xl border border-[#dce5ed] bg-white p-4 transition-all duration-300 hover:border-[#2f75bd]/40 hover:shadow-[0_5px_18px_rgba(16,46,80,0.06)] sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf5fc] text-[#2f75bd] transition-colors group-hover:bg-[#174f84] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-[#2f75bd]">
                        {feature.number}
                      </span>

                      <h3 className="text-sm font-bold text-[#102e50] transition-colors group-hover:text-[#2f75bd] sm:text-base">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="text-xs leading-5 text-[#607184] sm:text-sm">
                      {feature.description}
                    </p>
                  </div>

                  {/* <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#a5b5c5] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2f75bd]"
                  /> */}
                </div>
              );
            })}

            {/* Bottom Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#eaf3fb] px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#174f84]">
                <CheckCircle2 size={16} />
                Simple. Clear. Reliable.
              </div>

              <span className="text-[11px] text-[#607184]">
                Built for science learners
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
// import React from "react";
// import {
//   ShieldCheck,
//   ScanSearch,
//   BookOpen,
//   Zap,
//   FlaskConical,
//   Check,
// } from "lucide-react";

// const features = [
//   {
//     number: "01",
//     icon: ScanSearch,
//     title: "All-in-One Calculator",
//     description: "Count, round and calculate significant figures in one place.",
//   },
//   {
//     number: "02",
//     icon: ShieldCheck,
//     title: "Reliable Accuracy",
//     description: "Get precise results using scientific rounding rules.",
//   },
//   {
//     number: "03",
//     icon: BookOpen,
//     title: "Learn as You Calculate",
//     description: "Understand calculations with clear step-by-step explanations.",
//   },
//   {
//     number: "04",
//     icon: Zap,
//     title: "Fast & Simple",
//     description: "Calculate effortlessly with an intuitive experience.",
//   },
// ];

// const WhyChooseUs: React.FC = () => {
//   return (
//     <section className="relative overflow-hidden bg-[#f4f8fc] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
//       <div className="mx-auto max-w-7xl">

//         {/* Heading */}
//         <div className="mb-10 text-center">
//           <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2f75bd]">
//             <FlaskConical size={15} />
//             WHY SIGFIGLAB
//           </span>

//           <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102e50] sm:text-3xl lg:text-4xl">
//             A Smarter Way to Understand
//             <span className="text-[#2f75bd]"> Significant Figures</span>
//           </h2>

//           <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#607184] sm:text-base">
//             Everything you need for accurate calculations and a better
//             understanding of significant figures.
//           </p>
//         </div>

//         {/* Feature Showcase */}
//         <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-[0_10px_35px_rgba(16,46,80,0.04)]">

//           {/* Top Accent */}
//           <div className="h-1 w-full bg-gradient-to-r from-[#102e50] via-[#2f75bd] to-[#8ec5ff]" />

//           <div className="grid grid-cols-1 divide-y divide-[#e8eef4] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">

//             {features.map((feature, index) => {
//               const Icon = feature.icon;

//               return (
//                 <div
//                   key={feature.number}
//                   className="group relative px-6 py-7 transition-colors duration-300 hover:bg-[#f8fbfe] sm:px-5 lg:px-6 lg:py-9"
//                 >
//                   {/* Number and Icon */}
//                   <div className="mb-8 flex items-center justify-between">
//                     <span className="font-mono text-sm font-bold tracking-wider text-[#b5c5d5]">
//                       {feature.number}
//                     </span>

//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf5fc] text-[#2f75bd] transition-all duration-300 group-hover:bg-[#174f84] group-hover:text-white group-hover:shadow-lg">
//                       <Icon size={21} strokeWidth={1.8} />
//                     </div>
//                   </div>

//                   {/* Content */}
//                   <h3 className="text-base font-bold text-[#102e50] transition-colors group-hover:text-[#2f75bd]">
//                     {feature.title}
//                   </h3>

//                   <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#607184]">
//                     {feature.description}
//                   </p>

//                   {/* Bottom Indicator */}
//                   <div className="mt-6 flex items-center gap-2">
//                     <span className="h-1 w-7 rounded-full bg-[#2f75bd] transition-all duration-300 group-hover:w-12" />
//                     <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
//                       Feature {index + 1}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}

//           </div>

//           {/* Bottom Information Bar */}
//           <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#e8eef4] bg-[#f8fbfe] px-5 py-4">
//             {["Easy to Use", "Accurate Results", "Made for Science Learners"].map(
//               (item) => (
//                 <div key={item} className="flex items-center gap-2">
//                   <Check size={14} className="text-emerald-500" />
//                   <span className="text-xs font-semibold text-[#607184]">
//                     {item}
//                   </span>
//                 </div>
//               )
//             )}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;