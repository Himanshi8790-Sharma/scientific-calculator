import type React from "react";
import type { Operation } from "./utils/sigfig";

export type Page =
  | "home"
  | "calculator"
  | "rules"
  | "examples"
  | "significant-figures-rounding"
  | "scientific-notation"
  | "arithmetic-operations"
  | "how-it-works"
  | "about"
  | "faq"
  | "blog"
  | "blog-detail"
  | "contact"
  | "privacy"
  | "terms"
  | "disclaimer"
  | "cookie-policy";
export interface NavItem {
  label: string;
  page: Page;
  hasDropdown?: boolean;
}

export type Mode = "sigfig" | "count" | "round" | "calculate" | "scientific";

export interface RuleItem {
  number: string;
  title: string;
  description: string;
  example: string;
}

export interface ExampleProblem {
  category:
    | "Counting"
    | "Rounding"
    | "Multiplication"
    | "Addition"
    | "Division"
    | "Scientific notation";
  problem: string;
  steps: string[];
  answer: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPostItem {
  tag: string;
  time: string;
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
  author: string;
  authorRole: string;
  authorBio: string;
  date: string;
  updatedDate: string;
  tags: string[];
  featured?: boolean;
}

export type LegalKind = "privacy" | "terms" | "disclaimer" | "cookie-policy";

export interface LegalSectionItem {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  intro: string;
  sections: LegalSectionItem[];
}
