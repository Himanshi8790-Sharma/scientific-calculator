import React from "react";
import { CheckCircle2, Zap } from "lucide-react";
import type { Page } from "../types";
import { Icon } from "../components/common/Icons";
import { Calculator } from "../components/calculator/Calculator";
// import { SigFigRulesSection } from "../components/sections/SigFigRulesSection";
// import { TrustBarSection } from "../components/sections/TrustBarSection";
// import { FeaturesSection } from "../components/sections/FeaturesSection";
// import { QuickReferenceSection } from "../components/sections/QuickReferenceSection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
// import { CommonMistakesSection } from "../components/sections/CommonMistakesSection";
// import { AudienceSection } from "../components/sections/AudienceSection";
// import { LearnSection } from "../components/sections/LearnSection";
import { FaqSection } from "../components/sections/FaqSection";
import { CtaSection } from "../components/sections/CtaSection";
import CalculationInfo from "@/components/sections/CalculationInfo";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import SignificantFiguresGuide from "./SignificantFiguresGuide";
import KeyFeatures from "./KeyFeatures";
import GuidesSection from "./GuidesSection";

interface HomePageProps {
  go: (p: Page) => void;
}

export function HomePage({ go }: HomePageProps) {
  return (
    <>
      {/* Main Calculator Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-[#dce7f2] bg-gradient-to-br from-[#eaf3fc] via-[#f9fcff] to-[#e4f0fb] pt-5 pb-7 text-[#0a2b4b] sm:pt-6 sm:pb-9">
        {/* Precision Dot-Matrix Blueprint Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(47, 117, 189, 0.16) 1.15px, transparent 1.15px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)",
          }}
        />

        {/* Soft Mesh Aurora Glows */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[760px] -translate-x-1/2 rounded-full bg-[#60a5e8]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-16 -left-24 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#2f75bd]/15 blur-3xl" />

        {/* Concentric Precision Arcs Behind Hero */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 520"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full w-full max-w-6xl opacity-55"
          fill="none"
        >
          <circle cx="600" cy="240" r="260" stroke="#c3dcf4" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="600" cy="240" r="370" stroke="#d4e7f8" strokeWidth="1" />
          <circle cx="600" cy="240" r="480" stroke="#dfeefb" strokeWidth="1" strokeDasharray="4 8" />
        </svg>

        {/* Subtle Scientific Margin Badges & Soft Sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
          <span className="absolute top-12 left-[6%] hidden rounded-xl border border-[#cde0f3] bg-white/75 px-3 py-1 font-mono text-xs font-bold text-[#2f75bd]/70 shadow-2xs backdrop-blur-xs lg:inline-block">
            ×10ⁿ
          </span>
          <span className="absolute bottom-24 right-[6%] hidden rounded-xl border border-[#cde0f3] bg-white/75 px-3 py-1 font-mono text-xs font-bold text-[#174f84]/65 shadow-2xs backdrop-blur-xs lg:inline-block">
            4 sig figs
          </span>

          {/* Soft 4-point star sparkles */}
          <svg
            viewBox="0 0 24 24"
            className="absolute top-10 left-[14%] h-4 w-4 animate-pulse text-[#2f75bd]/45"
            fill="currentColor"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute top-16 right-[14%] h-5 w-5 animate-pulse text-[#60a5e8]/55"
            style={{ animationDelay: "700ms" }}
            fill="currentColor"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute bottom-14 left-[11%] hidden h-4 w-4 text-amber-400/60 sm:block"
            fill="currentColor"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute top-1/2 right-[4%] hidden h-4 w-4 animate-pulse text-[#2f75bd]/40 md:block"
            style={{ animationDelay: "1200ms" }}
            fill="currentColor"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>

          {/* Faint soft dots */}
          <span className="absolute top-24 left-[8%] hidden h-2 w-2 rounded-full bg-[#60a5e8]/45 sm:block" />
          <span className="absolute bottom-16 right-[12%] hidden h-1.5 w-1.5 rounded-full bg-[#2f75bd]/35 sm:block" />
        </div>

        {/* Subtle atom illustrations */}
        <div className="pointer-events-none absolute top-6 right-8 hidden text-[#2f75bd]/10 lg:block">
          <Icon name="atom" size={120} />
        </div>
        <div className="pointer-events-none absolute bottom-6 left-8 hidden text-[#2f75bd]/10 lg:block">
          <Icon name="atom" size={110} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Compact Hero Header Before Calculator */}
          <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-[2.3rem] lg:leading-tight">
              Sig Fig{" "}
              <span className="bg-gradient-to-r from-[#174f84] to-[#2f75bd] bg-clip-text text-transparent">
                Calculator
              </span>
            </h1>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#425a70] sm:text-sm">
              Count, round, and calculate with significant figures in one place. Type a
              value, press a button, and see exactly which digits count.
            </p>

            {/* Compact Trust Strip */}
            <div className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 rounded-2xl border border-[#cfe0f0] bg-white/95 px-3.5 py-1.5 shadow-[0_4px_14px_rgba(23,79,132,0.06)] backdrop-blur-xs sm:rounded-full sm:px-5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#102e50] sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>Free of cost</span>
              </span>

              <span className="hidden h-3 w-px bg-[#d6e2ed] sm:inline-block" />

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#102e50] sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>No need to install</span>
              </span>

              <span className="hidden h-3 w-px bg-[#d6e2ed] sm:inline-block" />

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#102e50] sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>Reasoning is shown with every answer</span>
              </span>
            </div>
          </div>

          {/* Calculator Widget (untouched) */}
          <div className="rounded-3xl shadow-[0_20px_50px_rgba(23,79,132,0.12)] ring-1 ring-[#d7e6f5] transition duration-500 hover:-translate-y-0.5">
            <Calculator />
          </div>

          {/* Subtle Helper Callout Below Calculator */}
          {/* <div className="mx-auto mt-4 flex max-w-2xl items-center justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#cfe0f0] bg-white/90 px-4 py-2 text-center shadow-2xs backdrop-blur-xs sm:rounded-full sm:px-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174f84]">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                <span>Your Answer is Just a Click Away!</span>
              </span>
              <span className="text-xs text-[#546e87]">
                Type in a number and calculate to discover its interesting digits, step by step!
              </span>
            </div>
          </div> */}
        </div>
      </section>

      {/* 02 Key features  */}
      <KeyFeatures />
      {/* 03 · How it works */}
      <HowItWorksSection />

      {/* 04 significiant figures */}
      <SignificantFiguresGuide />

      {/* 05 why choose us ka  */}
      <WhyChooseUs />

      {/* 06 content */}
      <CalculationInfo />

      {/* 07  guide */}
      <GuidesSection/>
      

      {/* 08 faq */}

      <FaqSection />

      {/* 09 testimonial */}
      <Testimonials />

      {/* 10  cta */}

      <CtaSection go={go} />
      
    </>
  );
}
