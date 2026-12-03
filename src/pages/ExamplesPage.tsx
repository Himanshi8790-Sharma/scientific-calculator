import React from "react";
import type { Page } from "../types";
import { GuideCalculatorFold } from "../components/guidePage/GuideCalculatorFold";
import { GuideHeroFold } from "../components/guidePage/GuideHeroFold";
import { CountingExamplesFold } from "../components/guidePage/CountingExamplesFold";
import { RoundingExamplesFold } from "../components/guidePage/RoundingExamplesFold";
import { AddSubtractExamplesFold } from "../components/guidePage/AddSubtractExamplesFold";
import { MultiplyDivideExamplesFold } from "../components/guidePage/MultiplyDivideExamplesFold";
import { RealLifeExamplesFold } from "../components/guidePage/RealLifeExamplesFold";
import { DifficultyExamplesFold } from "../components/guidePage/DifficultyExamplesFold";
import { RelatedResourcesFold } from "../components/guidePage/RelatedResourcesFold";
import Testimonials from "../components/sections/Testimonials";
import { GuideFinalCtaFold } from "../components/guidePage/GuideFinalCtaFold";
import { FaqSection } from "@/components/sections/FaqSection";

interface ExamplesPageProps {
  go: (p: Page) => void;
}

export function ExamplesPage({ go }: ExamplesPageProps) {
  return (
    <main className="bg-white">
      {/* Fold 1: Interactive Calculator */}
      <GuideCalculatorFold />

      {/* Fold 2: Significant Figures Examples Hero & Quick Example */}
      <GuideHeroFold go={go} />

      {/* Fold 3: Counting Significant Figures Examples */}
      <CountingExamplesFold go={go} />

      {/* Fold 4: Rounding Significant Figures Examples */}
      <RoundingExamplesFold go={go} />

      {/* Fold 5: Addition & Subtraction Examples */}
      <AddSubtractExamplesFold go={go} />

      {/* Fold 6: Multiplication & Division Examples */}
      <MultiplyDivideExamplesFold go={go} />

      {/* Fold 7: Real-Life Science & Chemistry Examples */}
      <RealLifeExamplesFold />

      {/* Fold 8: Significant Figures Examples by Difficulty */}
      <DifficultyExamplesFold />

      {/* Fold 9: Related Learning Resources */}
      <RelatedResourcesFold go={go} />

      {/* Fold 10: FAQ */}
      
            <FaqSection />

      {/* Fold 11: Final CTA */}
      <GuideFinalCtaFold go={go} />
    </main>
  );
}
