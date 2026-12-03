import React from "react";
import type { Page } from "../types";
import { AboutHeroFold } from "../components/aboutPage/AboutHeroFold";
import { AboutWhoWeAreFold } from "../components/aboutPage/AboutWhoWeAreFold";
import { AboutMissionFold } from "../components/aboutPage/AboutMissionFold";
import { AboutCalculatorOffersFold } from "../components/aboutPage/AboutCalculatorOffersFold";
import { AboutHowItWorksFold } from "../components/aboutPage/AboutHowItWorksFold";
import { AboutWhoWeHelpFold } from "../components/aboutPage/AboutWhoWeHelpFold";
import { AboutAccuracyApproachFold } from "../components/aboutPage/AboutAccuracyApproachFold";
import { AboutResourcesFold } from "../components/aboutPage/AboutResourcesFold";
import { AboutContactFeedbackFold } from "../components/aboutPage/AboutContactFeedbackFold";
import { AboutFinalCtaFold } from "../components/aboutPage/AboutFinalCtaFold";
import { FaqSection } from "@/components/sections/FaqSection";

interface AboutPageProps {
  go: (p: Page) => void;
}

export function AboutPage({ go }: AboutPageProps) {
  return (
    <main className="bg-white">
      {/* Fold 1: About Hero + Interactive Preview */}
      <AboutHeroFold go={go} />

      {/* Fold 2: Who We Are */}
      <AboutWhoWeAreFold />

      {/* Fold 3: Our Mission */}
      <AboutMissionFold />

      {/* Fold 4: What You Can Do With Our Calculator */}
      <AboutCalculatorOffersFold go={go} />

      {/* Fold 5: How we work */}
      <AboutHowItWorksFold go={go} />

      {/* Fold 6:  Our Learning Community*/}
      <AboutWhoWeHelpFold />

      {/* Fold 7: Our Approach y */}
      <AboutAccuracyApproachFold />

      {/* Fold 8: Explore Our Learning Resources */}
      <AboutResourcesFold go={go} />

      {/* Fold 9: We Value Your Feedback / Contact */}
      <AboutContactFeedbackFold go={go} />
       {/* Fold 10: FAQ */}
            
                  <FaqSection />
      

      {/* Fold 10: Final CTA */}
      <AboutFinalCtaFold go={go} />
    </main>
  );
}
