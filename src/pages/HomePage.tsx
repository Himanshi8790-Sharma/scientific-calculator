import React from "react";
import type { Page } from "../types";
import { Icon } from "../components/common/Icons";
import { Calculator } from "../components/calculator/Calculator";
import { SigFigRulesSection } from "../components/sections/SigFigRulesSection";
import { TrustBarSection } from "../components/sections/TrustBarSection";
import { FeaturesSection } from "../components/sections/FeaturesSection";
import { QuickReferenceSection } from "../components/sections/QuickReferenceSection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { CommonMistakesSection } from "../components/sections/CommonMistakesSection";
import { AudienceSection } from "../components/sections/AudienceSection";
import { LearnSection } from "../components/sections/LearnSection";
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
      {/* <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f9fcff] to-[#f4f9fd] py-8 "> */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f3f8fd] via-[#f9fcff] to-[#f4f9fd] py-8">
        {/* Background ambient decorations */}
        <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-16 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />

        {/* Subtle atom illustrations matching reference image */}
        <div className="pointer-events-none absolute top-4 right-6 sm:top-6 sm:right-12 text-blue-200/40 hidden sm:block">
          <Icon name="atom" size={130} />
        </div>
        <div className="pointer-events-none absolute -bottom-6 left-6 sm:left-12 text-blue-200/30 hidden sm:block">
          <Icon name="atom" size={120} />
        </div>

        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="transition duration-500 hover:-translate-y-0.5">
            <Calculator />
          </div>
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
      {/* 01 · Sig Fig Rules */}
      {/* <SigFigRulesSection /> */}

      {/* 02 · Trust bar */}
      {/* <TrustBarSection /> */}

      {/* 04 · Quick reference table */}
      {/* <QuickReferenceSection /> */}

      {/* 05 · How it works */}
      {/* <HowItWorksSection /> */}

      {/* 06 · Common mistakes */}
      {/* <CommonMistakesSection /> */}

      {/* 07 · Who it’s for */}
      {/* <AudienceSection /> */}

      {/* 08 · Learn */}
      {/* <LearnSection go={go} /> */}
      {/* 03 · Features */}
      {/* <FeaturesSection /> */}

      {/* 09 · FAQ */}
      {/* <FaqSection /> */}

      {/* testimonial */}
      {/* <Testimonials /> */}

      {/* 10 · Conversion Strip */}
      {/* <CtaSection go={go} /> */}
    </>
  );
}
