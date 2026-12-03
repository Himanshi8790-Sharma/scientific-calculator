import React from "react";
import type { Page } from "../types";
import { ContactHeroFold } from "../components/contactPage/ContactHeroFold";
import { ContactFormSection } from "../components/contactPage/ContactFormSection";
import { ContactQuickHelpFold } from "../components/contactPage/ContactQuickHelpFold";

interface ContactPageProps {
  go?: (p: Page) => void;
}

export function ContactPage({ go }: ContactPageProps) {
  return (
    <main className="bg-white">
      <ContactHeroFold />
      <ContactFormSection go={go} />
      <ContactQuickHelpFold go={go} />
    </main>
  );
}
