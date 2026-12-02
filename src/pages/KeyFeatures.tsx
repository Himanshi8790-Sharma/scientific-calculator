import React from "react";
import {
  Calculator,
  Target,
  Zap,
  BookOpen,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Accurate Calculations",
    description: "Get precise significant figure calculations every time.",
  },
  {
    icon: Target,
    title: "Smart Rounding",
    description: "Round numbers to the exact significant figures you need.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Calculate and get results instantly without delays.",
  },
  {
    icon: BookOpen,
    title: "Step-by-Step Solutions",
    description: "Understand how each calculation works with clear steps.",
  },
  {
    icon: ShieldCheck,
    title: "100% Free to Use",
    description: "Access all essential calculator features without signup.",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    description: "Use the calculator smoothly on desktop, tablet, or mobile.",
  },
];
// bg-[#f4f8fc]
export default function KeyFeatures() {
  return (
    // <section className="relative overflow-hidden  px-5 py-6 sm:px-8">
    <section className="relative overflow-hidden bg-white px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 text-center">
          <span className="mb-3 inline-block rounded-full border border-[#dce5ed] bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-[#2f75bd]">
            Features
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-[#102e50] sm:text-4xl">
            Key Features of Our{" "}
            <span className="text-[#2f75bd]">Calculator</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#607184] sm:text-base">
            Everything you need for simple, accurate, and effortless significant
            figure calculations.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-[#dce5ed] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2f75bd]/40 hover:shadow-xl hover:shadow-[#174f84]/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf5fc] text-[#2f75bd] transition-all duration-300 group-hover:bg-[#174f84] group-hover:text-white">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3 className="mb-2 text-lg font-bold text-[#102e50]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-[#607184]">
                  {feature.description}
                </p>

                <div className="absolute bottom-0 left-6 right-6 h-[2px] scale-x-0 rounded-full bg-[#2f75bd] transition-transform duration-300 group-hover:scale-x-100" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
