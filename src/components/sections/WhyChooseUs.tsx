import React from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Target,
  Zap,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Calculator,
    title: "Count, round, calculate in one place",
    description:
      "Use the same significant figure calculator for counting digits, rounding values, and finishing arithmetic. No tab-hopping.",
    iconWrap: "bg-[#eaf3fc] text-[#2f75bd]",
    arrowWrap: "bg-[#eaf3fc] text-[#2f75bd] group-hover:bg-[#2f75bd] group-hover:text-white",
    borderHover: "hover:border-[#b5d2ee]",
  },
  {
    number: "02",
    icon: Target,
    title: "Results that respect your data",
    description:
      "Answers are expected to agree with the accuracy of your original measurement; you don’t overestimate your accuracy.",
    iconWrap: "bg-[#e9f9ef] text-[#16a34a]",
    arrowWrap: "bg-[#e9f9ef] text-[#16a34a] group-hover:bg-[#16a34a] group-hover:text-white",
    borderHover: "hover:border-[#b7ebc9]",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Explanations that teach",
    description:
      "Short and to-the-point information notes are simple to read and understand for why one count was made or a digit dropped.",
    iconWrap: "bg-[#f3eeff] text-[#7c3aed]",
    arrowWrap: "bg-[#f3eeff] text-[#7c3aed] group-hover:bg-[#7c3aed] group-hover:text-white",
    borderHover: "hover:border-[#d8c7fd]",
  },
  {
    number: "04",
    icon: Zap,
    title: "Clean and Quick",
    description:
      "No clutter in an easy layout so you can complete a problem set in minutes.",
    iconWrap: "bg-[#fff6e5] text-[#d97706]",
    arrowWrap: "bg-[#fff6e5] text-[#d97706] group-hover:bg-[#d97706] group-hover:text-white",
    borderHover: "hover:border-[#f5d599]",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f4f8fc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Heading matching Image 5 & Document */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <div className="mb-3 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 bg-[#c9daea] sm:w-16" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cce0f4] bg-[#e6f0fb] px-4 py-1 text-xs font-bold text-[#174f84]">
              <FlaskConical className="h-3.5 w-3.5 text-[#2f75bd]" />
              <span>Why SigFigLab?</span>
            </span>
            <span className="h-px w-8 bg-[#c9daea] sm:w-16" />
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-[2.25rem]">
            Why Choose <span className="text-[#2f75bd]">SigFigLab?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4f677f] sm:text-base">
            One clean workspace for checking homework, polishing lab reports, and
            finally understanding the rules.
          </p>
        </div>

        {/* Main Split Layout */}
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Panel: Precision you can see */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a2b4b] via-[#102e50] to-[#153c66] p-6 text-white shadow-[0_14px_38px_rgba(10,43,75,0.18)] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full border-[32px] border-white/[0.04]"
            />

            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#8ec5ff]">
                <Calculator className="h-5 w-5" />
              </div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8ec5ff]">
                Precision Preview
              </p>

              <h3 className="mt-2 text-2xl font-extrabold leading-snug text-white sm:text-[1.75rem]">
                Precision you can see
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-blue-100/80">
                Watch how a value like <span className="font-mono font-semibold text-white">5.4782</span>{" "}
                becomes <span className="font-mono font-semibold text-[#7cc4fa]">5.48</span> when rounded
                to three significance digits, with each step laid out.
              </p>
            </div>

            {/* Mini Example Card matching document */}
            <div className="relative mt-7 rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-xs">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-blue-100/80">
                  Significant Figures Rounding
                </span>
                <span className="rounded-full bg-[#16a34a] px-3 py-0.5 text-[11px] font-bold text-white">
                  Example
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-2xl font-extrabold tracking-wide sm:text-3xl">
                <span className="text-blue-200/75">5.4782</span>
                <ArrowRight className="h-5 w-5 text-[#60a5e8]" />
                <span className="rounded-lg bg-[#2f75bd] px-2.5 py-0.5 text-white shadow-xs">
                  5.48
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-left">
                <div>
                  <p className="text-[11px] text-blue-100/65">Origins</p>
                  <p className="mt-0.5 font-mono text-base font-bold text-white sm:text-lg">
                    5.4782
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-blue-100/65">Rounded to 3 sig fig</p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#7cc4fa] sm:text-lg">
                    5.48
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-blue-100/65">Digits kept</p>
                  <p className="mt-0.5 font-mono text-base font-bold text-emerald-300 sm:text-lg">
                    3
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 flex items-center gap-2 text-xs font-medium text-blue-100/85">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>Learn the logic, not just the answer.</span>
            </div>
          </div>

          {/* Right Side: 4 Colorful Icon Cards */}
          <div className="flex flex-col justify-between gap-3.5">
            <div className="space-y-3.5">
              {reasons.map((reason) => {
                const ReasonIcon = reason.icon;
                return (
                  <div
                    key={reason.number}
                    className={`group flex items-center gap-4 rounded-2xl border border-[#dce5ed] bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(16,46,80,0.06)] sm:p-5 ${reason.borderHover}`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${reason.iconWrap}`}
                    >
                      <ReasonIcon className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold text-[#174f84]">
                          {reason.number}
                        </span>
                        <h3 className="text-[0.95rem] font-bold text-[#0a2b4b] sm:text-base">
                          {reason.title}
                        </h3>
                      </div>

                      <p className="mt-1 text-xs leading-relaxed text-[#526a82] sm:text-sm">
                        {reason.description}
                      </p>
                    </div>

                    <div
                      className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:flex ${reason.arrowWrap}`}
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Tagline Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#d6e4f2] bg-[#e9f2fb] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#174f84] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 text-[#16a34a]" />
                <span>Clear. Dependable. Student-friendly.</span>
              </div>

              <span className="text-[11px] font-medium text-[#546e87]">
                One workspace for precision learning
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
