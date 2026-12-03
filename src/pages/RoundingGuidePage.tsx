import React from "react";
import type { Page } from "../types";
import { RoundingHeroFold } from "../components/roundingPage/RoundingHeroFold";
import { RoundingIntroFold } from "../components/roundingPage/RoundingIntroFold";
import { RoundingRulesFold } from "../components/roundingPage/RoundingRulesFold";
import { RoundingStepsFold } from "../components/roundingPage/RoundingStepsFold";
import { RoundingWorkedExamplesFold } from "../components/roundingPage/RoundingWorkedExamplesFold";
import { RoundingNumberTypesFold } from "../components/roundingPage/RoundingNumberTypesFold";
import { RoundingMistakesFold } from "../components/roundingPage/RoundingMistakesFold";
import { RoundingFaqFold } from "../components/roundingPage/RoundingFaqFold";
import { RoundingGuidesFold } from "../components/roundingPage/RoundingGuidesFold";
import { RoundingCtaFold } from "../components/roundingPage/RoundingCtaFold";

interface RoundingGuidePageProps {
  go: (p: Page) => void;
}

export function RoundingGuidePage({ go }: RoundingGuidePageProps) {
  return (
    <main className="bg-white">
      <RoundingHeroFold go={go} />
      <RoundingIntroFold />
      <RoundingRulesFold />
      <RoundingStepsFold />
      <RoundingWorkedExamplesFold />
      <RoundingNumberTypesFold />
      <RoundingMistakesFold />
      <RoundingFaqFold />
      <RoundingGuidesFold go={go} />
      <RoundingCtaFold go={go} />
    </main>
  );
}
