
import React from "react";
import type { Page } from "../../types";
import { Logo } from "./Logo";

interface FooterProps {
  go: (page: Page) => void;
}

interface FooterGroupProps {
  title: string;
  links: [string, Page][];
  go: (page: Page) => void;
}

function FooterGroup({ title, links, go }: FooterGroupProps) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-bold text-white sm:text-base">
        {title}
      </h3>

      <ul className="flex flex-col gap-3">
        {links.map(([label, page]) => (
          <li key={label}>
            <button
              onClick={() => go(page)}
              className="text-left text-sm text-slate-300/80 transition-colors duration-200 hover:text-white"
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ go }: FooterProps) {
  return (
    <footer className="relative mt-16 overflow-hidden bg-[#092744] text-white sm:mt-20">

      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

      <div className="site-container relative">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr_1fr] lg:gap-10 lg:py-14">

          {/* Brand */}
          <div className="col-span-2 max-w-sm sm:col-span-1">
            <div className="mb-5 inline-block">
              <Logo onClick={() => go("home")} dark />
            </div>

            <p className="max-w-xs text-sm leading-6 text-slate-300/75">
              Sig Fig Lab- Sig Fig Lab helps you understand and practice significant figures with simple explanations and step-by-step examples. Learn rounding rules, measurement accuracy, and calculations with confidence using easy-to-use tools.
            </p>
          </div>

          {/* Calculator */}
          <FooterGroup
            title="Calculator"
            links={[
              ["Significant Figures Calculator", "home"],
              ["How It Works", "how-it-works"],
            ]}
            go={go}
          />

          {/* Learning Resources */}
          <FooterGroup
            title="Learning Resources"
            links={[
              ["Significant Figures Rules", "rules"],
              ["Significant Figures Examples", "examples"],
              ["Significant Figures Rounding", "calculator"],
              ["Scientific Notation", "calculator"],
              ["Arithmetic Operations", "calculator"],
            ]}
            go={go}
          />

          {/* Company */}
          <FooterGroup
            title="Company"
            links={[
              ["About Us", "about"],
              ["Contact Us", "contact"],
              ["Blogs", "blog"],
            ]}
            go={go}
          />

          {/* Help & Information */}
          <FooterGroup
            title="Help & Information"
            links={[
              ["FAQs", "faq"],
              ["Privacy Policy", "privacy"],
              ["Disclaimer", "disclaimer"],
              ["Terms & Conditions", "terms"],
              ["Cookie Policy", "cookie-policy"],
            ]}
            go={go}
          />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.08]">
          <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-xs leading-5 text-slate-400">
              © {new Date().getFullYear()}{" "}
              <span className="font-medium text-slate-300">SigFigLab</span>.
              All rights reserved.
            </p>

            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              Built for learning
              <span className="text-blue-400">·</span>
              Designed for precision & clarity
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
