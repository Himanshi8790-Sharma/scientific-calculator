
import type { NavItem, Page } from "../types";

export const pageTitles: Record<Page, string> = {
  home: "Sig Fig Calculator",
  calculator: "Significant Figures Calculator",
  rules: "Significant Figures Rules Explained With Easy Examples",
  examples: "Examples on Significant Figures with Answers (Counting, Rounding & Operations)",
  "significant-figures-rounding": "Significant Figures Rounding Guide",
  "scientific-notation": "Scientific Notation Guide",
  "arithmetic-operations": "Arithmetic Operations Guide",
  "how-it-works": "How It Works",
  about: "About Us",
  faq: "Frequently Asked Questions",
  blog: "Learning Center",
  "blog-detail": "Why Significant Figures Matter",
  contact: "Contact Us",
  privacy: "Privacy Policy",
  terms: "Terms of Use",
  disclaimer: "Disclaimer",
  "cookie-policy": "Cookie Policy",
};

export const navItems: NavItem[] = [
  // { label: "Rules", page: "rules" },
  { label: "Calculator", page: "home" },

  { label: "Guides", page: "examples", hasDropdown: true },
  { label: "Blogs", page: "blog" },
  { label: "About", page: "about" },
  { label: "How It Works", page: "how-it-works" },
  { label: "FAQ", page: "faq" },
  { label: "Contact", page: "contact" },
];

export const pageDescriptions: Partial<Record<Page, string>> = {
  home: "Use our free sig fig calculator to count, round, and calculate significant figures with clear step-by-step explanations. No sign-up needed.",
  rules:
    "Learn significant figures rules with easy examples. See rules for significant figures in addition and multiplication, plus a chart and common mistakes.",
  examples:
    "Learn significant figures examples step by step. View examples of significant figures, worked answers to rules, rounding, and real problems for the lab that you can try right away.",
};

export const guideItems = [
  { label: "Significant Figures Rules", page: "rules" as Page },
  { label: "Significant Figures Rounding", page: "significant-figures-rounding" as Page },
  { label: "Scientific Notation", page: "scientific-notation" as Page },
  { label: "Arithmetic Operations", page: "arithmetic-operations" as Page },
];