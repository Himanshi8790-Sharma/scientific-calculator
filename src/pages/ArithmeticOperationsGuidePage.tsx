import React from "react";
import type { Page } from "../types";
import { ArithmeticHeroFold } from "../components/arithmeticOperationsPage/ArithmeticHeroFold";
import { ArithmeticIntroFold } from "../components/arithmeticOperationsPage/ArithmeticIntroFold";
import { ArithmeticRulesFold } from "../components/arithmeticOperationsPage/ArithmeticRulesFold";
import { ArithmeticAddSubFold } from "../components/arithmeticOperationsPage/ArithmeticAddSubFold";
import { ArithmeticMulDivFold } from "../components/arithmeticOperationsPage/ArithmeticMulDivFold";
import { ArithmeticComparisonFold } from "../components/arithmeticOperationsPage/ArithmeticComparisonFold";
import { ArithmeticMixedFold } from "../components/arithmeticOperationsPage/ArithmeticMixedFold";
import { ArithmeticMistakesFold } from "../components/arithmeticOperationsPage/ArithmeticMistakesFold";
import { ArithmeticFaqFold } from "../components/arithmeticOperationsPage/ArithmeticFaqFold";
import { ArithmeticCtaFold } from "../components/arithmeticOperationsPage/ArithmeticCtaFold";

interface ArithmeticOperationsGuidePageProps {
  go: (p: Page) => void;
}

export function ArithmeticOperationsGuidePage({
  go,
}: ArithmeticOperationsGuidePageProps) {
  return (
    <main className="bg-white">
      <ArithmeticHeroFold go={go} />
      <ArithmeticIntroFold />
      <ArithmeticRulesFold />
      <ArithmeticAddSubFold />
      <ArithmeticMulDivFold />
      <ArithmeticComparisonFold />
      <ArithmeticMixedFold />
      <ArithmeticMistakesFold />
      <ArithmeticFaqFold />
      <ArithmeticCtaFold go={go} />
    </main>
  );
}
