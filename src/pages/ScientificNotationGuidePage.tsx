import React from "react";
import type { Page } from "../types";
import { SciHeroFold } from "../components/scientificNotationPage/SciHeroFold";
import { SciIntroFold } from "../components/scientificNotationPage/SciIntroFold";
import { SciExamplesFold } from "../components/scientificNotationPage/SciExamplesFold";
import { SciConversionStepsFold } from "../components/scientificNotationPage/SciConversionStepsFold";
import { SciExponentsFold } from "../components/scientificNotationPage/SciExponentsFold";
import { SciToStandardFold } from "../components/scientificNotationPage/SciToStandardFold";
import { SciSigFigRelationFold } from "../components/scientificNotationPage/SciSigFigRelationFold";
import { SciMistakesFold } from "../components/scientificNotationPage/SciMistakesFold";
import { SciFaqFold } from "../components/scientificNotationPage/SciFaqFold";
import { SciCtaFold } from "../components/scientificNotationPage/SciCtaFold";

interface ScientificNotationGuidePageProps {
  go: (p: Page) => void;
}

export function ScientificNotationGuidePage({ go }: ScientificNotationGuidePageProps) {
  return (
    <main className="bg-white">
      <SciHeroFold go={go} />
      <SciIntroFold />
      <SciExamplesFold />
      <SciConversionStepsFold />
      <SciExponentsFold />
      <SciToStandardFold />
      <SciSigFigRelationFold go={go} />
      <SciMistakesFold />
      <SciFaqFold />
      <SciCtaFold go={go} />
    </main>
  );
}
