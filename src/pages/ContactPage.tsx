import React from "react";
import type { Page } from "../types";
import { ContactHeroFold } from "../components/contactPage/ContactHeroFold";
import { ContactFormSection } from "../components/contactPage/ContactFormSection";
import { ContactQuickHelpFold } from "../components/contactPage/ContactQuickHelpFold";
import ContactCalculatorInfo from "@/components/contactPage/ContactCalculatorInfo";

interface ContactPageProps {
  go?: (p: Page) => void;
}

export function ContactPage({ go }: ContactPageProps) {
  return (
    <main className="bg-white">
      <ContactHeroFold />
      <ContactFormSection go={go} />
      {/* <ContactQuickHelpFold go={go} /> */}
      <ContactCalculatorInfo/>
    </main>
  );
}
