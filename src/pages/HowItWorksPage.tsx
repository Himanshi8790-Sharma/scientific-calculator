// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import type { Page } from "../types";
// import { HowHeroFold } from "../components/howItWorksPage/HowHeroFold";
// import { HowDoesItWorkFold } from "../components/howItWorksPage/HowDoesItWorkFold";
// import { WhereDataComesFromFold } from "../components/howItWorksPage/WhereDataComesFromFold";
// import { WhatDigitsWeCalculateFold } from "../components/howItWorksPage/WhatDigitsWeCalculateFold";
// import { CalculationModesFold } from "../components/howItWorksPage/CalculationModesFold";
// import { StepByStepProcedureFold } from "../components/howItWorksPage/StepByStepProcedureFold";
// import { WhyIsItUsefulFold } from "../components/howItWorksPage/WhyIsItUsefulFold";
// import { WhyTrustUsFold } from "../components/howItWorksPage/WhyTrustUsFold";
// import { HowFaqFold } from "../components/howItWorksPage/HowFaqFold";
// import { HowFinalCtaFold } from "../components/howItWorksPage/HowFinalCtaFold";

// gsap.registerPlugin(ScrollTrigger);

// interface HowItWorksPageProps {
//   go: (p: Page) => void;
// }

// export function HowItWorksPage({ go }: HowItWorksPageProps) {
//   const pageRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     if (
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       return;
//     }

//     const ctx = gsap.context(() => {
//       gsap.from('[data-gsap="hero-left"]', {
//         y: 18,
//         opacity: 0,
//         duration: 0.65,
//         ease: "power2.out",
//         clearProps: "transform,opacity",
//       });

//       gsap.from('[data-gsap="hero-right"]', {
//         y: 22,
//         opacity: 0,
//         duration: 0.7,
//         delay: 0.1,
//         ease: "power2.out",
//         clearProps: "transform,opacity",
//       });

//       gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
//         gsap.from(el, {
//           y: 20,
//           opacity: 0,
//           duration: 0.55,
//           ease: "power2.out",
//           clearProps: "transform,opacity",
//           scrollTrigger: {
//             trigger: el,
//             start: "top 88%",
//             once: true,
//           },
//         });
//       });

//       gsap.utils
//         .toArray<HTMLElement>('[data-gsap="stagger-group"]')
//         .forEach((group) => {
//           const cards = group.querySelectorAll('[data-gsap-item="card"]');
//           if (!cards.length) return;
//           gsap.from(cards, {
//             y: 18,
//             opacity: 0,
//             duration: 0.5,
//             stagger: 0.09,
//             ease: "power2.out",
//             clearProps: "transform,opacity",
//             scrollTrigger: {
//               trigger: group,
//               start: "top 86%",
//               once: true,
//             },
//           });
//         });
//     }, pageRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <main ref={pageRef} className="bg-white">
//       <HowHeroFold go={go} />
//       <HowDoesItWorkFold />
//       <WhereDataComesFromFold />
//       <WhatDigitsWeCalculateFold />
//       <CalculationModesFold go={go} />
//       <StepByStepProcedureFold />
//       <WhyIsItUsefulFold go={go} />
//       <WhyTrustUsFold />
//       <HowFaqFold />
//       <HowFinalCtaFold go={go} />
//     </main>
//   );
// }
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