import React from "react";
import { ArrowRight } from "lucide-react";

interface StepItem {
  step: string;
  label: string;
  title: string;
  description: string;
  type: "input" | "result" | "learn";
}

const steps: StepItem[] = [
  {
    step: "01",
    label: "Step 01",
    title: "Enter your value",
    description:
      "Type a whole number, a decimal, or scientific notation such as 2.5e-6. The Sig Figs Calculator reads the format for you.",
    type: "input",
  },
  {
    step: "02",
    label: "Step 02",
    title: "Get the result",
    description:
      "The number is instantly displayed, then the digits of importance are indicated for easy viewing.",
    type: "result",
  },
  {
    step: "03",
    label: "Step 03",
    title: "Read the reasoning",
    description:
      "Show the explanation and explain why each zero occurred. Once you try a couple of times, you’ll begin to recognize the pattern.",
    type: "learn",
  },
];

function StepVisual({ type }: { type: StepItem["type"] }) {
  if (type === "input") {
    return (
      <div className="relative mt-5 flex h-28 w-full items-center justify-center rounded-2xl bg-[#eff6fd]/80 px-4">
        <div className="relative flex items-center rounded-xl border border-[#c7ddf3] bg-white px-4 py-2.5 shadow-xs">
          <span className="font-mono text-base font-bold tracking-wide text-[#0a2b4b]">
            2.5e-6
          </span>
          <span className="ml-1 inline-block h-5 w-0.5 bg-[#2f75bd]" />
        </div>
        {/* Subtle click hand badge */}
        <svg
          viewBox="0 0 48 48"
          className="absolute right-6 bottom-1 h-11 w-11 drop-shadow-xs"
          aria-hidden="true"
        >
          <path
            d="M21 8v15l-4-3.2a2.5 2.5 0 0 0-3.5.4c-.8 1-.7 2.4.2 3.3l7.8 8.3c1.1 1.2 2.7 1.8 4.3 1.8h6.7c3 0 5.5-2.5 5.5-5.5v-8.6a2.3 2.3 0 0 0-4.4-.9 2.3 2.3 0 0 0-4.2-1 2.3 2.3 0 0 0-4-1.1V8a2.2 2.2 0 1 0-4.4 0Z"
            fill="#f7c89b"
            stroke="#0a2b4b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="22" y="34" width="15" height="6" rx="2" fill="#1d6fd6" />
          <path d="M13 8 L16 11 M10 14 L14 14 M31 7 L28 10" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (type === "result") {
    return (
      <div className="relative mt-5 flex h-28 w-full items-center justify-center rounded-2xl bg-[#eff6fd]/80 px-4">
        <div className="w-full max-w-[200px] overflow-hidden rounded-xl border border-[#cbdcf0] bg-white shadow-sm">
          <div className="bg-[#0a2b4b] px-3 py-1 text-center text-[11px] font-bold tracking-wide text-white">
            Result
          </div>
          <div className="px-3 py-2.5 text-center">
            <div className="font-mono text-lg font-extrabold tracking-tight text-[#0a2b4b]">
              <span className="text-[#185891]">2.5</span>
              <span className="text-[#2f75bd]">e-6</span>
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[#546e87]">
              (2 Significant Figures)
            </div>
          </div>
        </div>
        <svg viewBox="0 0 28 28" className="absolute top-2 right-5 h-6 w-6" aria-hidden="true">
          <path d="M5 17 L13 11 M8 22 L17 19 M4 10 L10 5" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative mt-5 flex h-28 w-full items-center justify-center rounded-2xl bg-[#eff6fd]/80 px-4">
      <svg viewBox="0 0 130 92" className="h-24 w-32" aria-hidden="true">
        {/* Glow */}
        <circle cx="65" cy="27" r="18" fill="#fef3c7" />
        {/* Lightbulb */}
        <path
          d="M65 13 C57.5 13 52 18.8 52 25.5 C52 30.2 54.8 33.4 58 36.2 V40 H72 V36.2 C75.2 33.4 78 30.2 78 25.5 C78 18.8 72.5 13 65 13 Z"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="1.6"
        />
        <rect x="59" y="40" width="12" height="4.5" rx="1.5" fill="#174f84" />
        <path d="M65 5 V9 M46 18 L50 20 M84 18 L80 20 M44 29 H48 M82 29 H86" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
        {/* Open book */}
        <path d="M22 50 Q43 44 65 52 Q87 44 108 50 L103 82 Q83 75 65 82 Q47 75 27 82 Z" fill="#1d6fd6" stroke="#0f4186" strokeWidth="1.8" />
        <path d="M27 48 Q46 42 64 50 L64 76 Q46 69 30 76 Z" fill="#ffffff" />
        <path d="M103 48 Q84 42 66 50 L66 76 Q84 69 100 76 Z" fill="#f7fbff" />
        <path d="M36 56 Q47 53 57 56 M36 63 Q47 60 57 63 M73 56 Q84 53 94 56 M73 63 Q84 60 94 63" stroke="#9ac3ee" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#dce5ed] bg-gradient-to-b from-[#edf5fc]/70 via-[#f6fafe] to-[#edf5fc]/60 px-4 py-12 sm:px-6 sm:py-16">
      {/* Subtle decorative math glyphs & glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-8 hidden font-serif text-6xl font-bold text-[#2f75bd]/10 select-none lg:block"
      >
        &Sigma;
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-10 hidden font-serif text-6xl font-bold text-[#2f75bd]/10 select-none lg:block"
      >
        &pi;
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Header matching reference design */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-10 bg-[#c9daea] sm:w-20" />
            <span className="inline-flex items-center rounded-full bg-[#0a2b4b] px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-xs">
              How It Works
            </span>
            <span className="h-px w-10 bg-[#c9daea] sm:w-20" />
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-[2.25rem] lg:leading-tight">
            From Raw Number To Clear Answer In{" "}
            <span className="text-[#2f75bd]">Three Moves</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4f677f] sm:text-base">
            No manuals and no Setup. Just a value and a click.
          </p>
        </div>

        {/* 3-Step Cards with Arrow Connectors */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
          {steps.map((item, idx) => (
            <React.Fragment key={item.step}>
              <div className="group relative flex flex-col justify-between rounded-2xl border border-[#dce6f0] bg-white px-6 pt-10 pb-6 text-center shadow-[0_8px_28px_rgba(16,46,80,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b7d0ea] hover:shadow-[0_14px_34px_rgba(23,79,132,0.1)]">
                {/* Overlapping Top Step Circle */}
                <div className="absolute -top-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#f2f7fc] bg-[#1d6fd6] text-sm font-extrabold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  {item.step}
                </div>

                <div>
                  <span className="inline-block rounded-full bg-[#e3effb] px-3.5 py-1 text-xs font-bold text-[#174f84]">
                    {item.label}
                  </span>

                  <h3 className="mt-3.5 text-lg font-bold tracking-tight text-[#0a2b4b] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#526a82]">
                    {item.description}
                  </p>
                </div>

                <StepVisual type={item.type} />
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden items-center justify-center md:flex">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d0e2f4] bg-white text-[#1d6fd6] shadow-xs">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
