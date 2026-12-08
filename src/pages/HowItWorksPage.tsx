
import React from "react";
import type { Page } from "../types";
import { HowHeroFold } from "../components/howItWorksPage/HowHeroFold";
import { HowDoesItWorkFold } from "../components/howItWorksPage/HowDoesItWorkFold";
import { WhereDataComesFromFold } from "../components/howItWorksPage/WhereDataComesFromFold";
import { WhatDigitsWeCalculateFold } from "../components/howItWorksPage/WhatDigitsWeCalculateFold";
import { CalculationModesFold } from "../components/howItWorksPage/CalculationModesFold";
import { StepByStepProcedureFold } from "../components/howItWorksPage/StepByStepProcedureFold";
import { WhyIsItUsefulFold } from "../components/howItWorksPage/WhyIsItUsefulFold";
import { WhyTrustUsFold } from "../components/howItWorksPage/WhyTrustUsFold";
import { HowFaqFold } from "../components/howItWorksPage/HowFaqFold";
import { HowFinalCtaFold } from "../components/howItWorksPage/HowFinalCtaFold";

interface HowItWorksPageProps {
  go: (p: Page) => void;
}

export function HowItWorksPage({ go }: HowItWorksPageProps) {
  return (
    <main className="bg-white">
      <HowHeroFold go={go} />
      <HowDoesItWorkFold />
      <WhereDataComesFromFold />
      <WhatDigitsWeCalculateFold />
      <CalculationModesFold go={go} />
      <StepByStepProcedureFold />
      <WhyIsItUsefulFold go={go} />
      <WhyTrustUsFold />
      <HowFaqFold />
      <HowFinalCtaFold go={go} />
    </main>
  );
}