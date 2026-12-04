import React from "react";
import { Calculator, CheckCircle2, Lightbulb } from "lucide-react";
import { BlogArticleContent } from "../../data/blog";

interface BlogArticleBodyProps {
  article: BlogArticleContent;
}

export function BlogArticleBody({ article }: BlogArticleBodyProps) {
  return (
    <div className="space-y-8">
      {/* Lead Summary Box */}
      <div className="rounded-2xl border-l-4 border-[#185891] bg-[#f4f8fc] p-5 sm:p-6">
        <p className="text-base font-medium leading-relaxed text-[#102e50] sm:text-lg">
          {article.lead}
        </p>
      </div>

      {/* Article Sections */}
      {article.sections.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-24 rounded-2xl border border-[#e3ecf4] bg-white p-6 shadow-2xs sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fa] text-xs font-bold text-[#174f84]">
              {idx + 1}
            </span>
            <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
              {section.heading}
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {section.body.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-[0.96875rem] leading-[1.78] text-[#334c64]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Bullet Points */}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="mt-5 space-y-2.5 rounded-xl border border-[#e6eef6] bg-[#f9fcff] p-4 sm:p-5">
              {section.bullets.map((bullet, bIdx) => (
                <li
                  key={bIdx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2b445c]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185891]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Worked Math Example */}
          {section.mathExample && (
            <div className="mt-5 overflow-hidden rounded-xl border border-[#cfe0f0] bg-[#f4f8fc]">
              <div className="flex items-center gap-2 border-b border-[#dbe7f3] bg-[#eaf2fa] px-4 py-2.5 text-xs font-bold tracking-wide text-[#174f84] uppercase">
                <Calculator className="h-3.5 w-3.5" />
                <span>Worked Example</span>
              </div>
              <div className="space-y-2 p-4 sm:p-5">
                <div className="font-mono text-sm font-semibold text-[#0a2b4b] sm:text-[0.95rem]">
                  {section.mathExample.calculation}
                </div>
                <div className="inline-block rounded-lg border border-[#bbf7d0] bg-[#effaf3] px-3 py-1.5 font-mono text-sm font-bold text-[#15803d]">
                  Result: {section.mathExample.result}
                </div>
                <p className="pt-1 text-sm leading-relaxed text-[#425a70]">
                  {section.mathExample.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Useful Tip Callout */}
          {section.callout && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#d6e6f5] bg-gradient-to-r from-[#f4f9ff] to-[#fafcff] p-4 sm:p-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#185891] text-white">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[#174f84] uppercase">
                  {section.callout.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#2b445c]">
                  {section.callout.text}
                </p>
              </div>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
