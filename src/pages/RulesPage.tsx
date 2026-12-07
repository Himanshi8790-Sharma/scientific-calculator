
import type { Page } from "../types";
import { RulesHeroSection } from "@/components/rulePage/RulesHeroSection";
import { RulesCTA } from "@/components/rulePage/RulesCTA";
import { BasicRules } from "@/components/rulePage/BasicRules";
import { SignificantRulesChart } from "@/components/rulePage/SignificantRulesChart";
import { MathematicalOperationRules } from "@/components/rulePage/MathematicalOperationRules";
import { SignificantFiguresExamples } from "@/components/rulePage/SignificantFiguresExamples";
import { FaqSection } from "@/components/sections/FaqSection";
import CommonMistakes from "@/components/rulePage/CommonMistakes";

interface RulesPageProps {
  go: (p: Page) => void;
}

const rulesFaqItems = [
  {
    question: "How many significant figures are in 0.03070?",
    answer:
      "It has 4. The leading zeros are ignored, 3 and 7 count, the zero between 7 and the end is captive, and the last zero counts because it follows the decimal point.",
  },
  {
    question: "What are the significant figures rules for addition?",
    answer:
      "Add the numbers as usual, then round the answer to the same number of decimal places as the measurement with the fewest decimals. Example: 12.6 + 0.347 = 12.947 → 12.9.",
  },
  {
    question: "What are the significant figures rules for multiplication?",
    answer:
      "Multiply the numbers together and round to the same number of significant figures as the smallest number of significant figures given. Example: 3.14 × 2.0 = 6.28 → 6.3.",
  },
  {
    question: "Do exact numbers follow the rules for significant figures?",
    answer:
      "No. Counted items (like 12 test tubes) and defined values (like 100 cm in 1 m) have unlimited significant figures, so they never limit your answer.",
  },
];

export function RulesPage({ go }: RulesPageProps) {
  return (
    <>
      {/* <PageHero
        eyebrow="Learning guide"
        title="Significant figures rules"
        text="Six straightforward rules for deciding which digits communicate precision—and why."
        icon={<Icon name="book" size={14} />}
      /> */}

      {/* 01 - Rules Hero */}
      <RulesHeroSection go={go} />

      {/* 02 - Significant Figures Guide */}
      <BasicRules />

      {/* 03  Quick Reference Chart*/}
      <SignificantRulesChart />

      {/* 04 Calculation Guide */}
      <MathematicalOperationRules />
      {/* 05 Learn With Examples */}
      <SignificantFiguresExamples />
      {/* 06 Avoid These Errors */}
      <CommonMistakes />

      {/* 07 · FAQ */}
      <FaqSection
        badge="QUICK ANSWERS"
        title="Frequently Asked Questions"
        subtitle=""
        items={rulesFaqItems}
      />

      {/* 08 - CTA */}
      <div className="site-container">
        <RulesCTA go={go} />
      </div>
    </>
  );
}
