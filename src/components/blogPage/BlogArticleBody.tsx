import React from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Info,
  Lightbulb,
} from "lucide-react";
import {
  BlogArticleCallout,
  BlogArticleContent,
  BlogArticleMathExample,
  BlogArticleTable,
} from "../../data/blog";
import { Page } from "../../types";

interface BlogArticleBodyProps {
  article: BlogArticleContent;
  go: (p: Page) => void;
}

interface ContentBlocksProps {
  body: string[];
  bullets?: string[];
  steps?: string[];
  table?: BlogArticleTable;
  mathExample?: BlogArticleMathExample;
  callout?: BlogArticleCallout;
}

function ContentBlocks({
  body,
  bullets,
  steps,
  table,
  mathExample,
  callout,
}: ContentBlocksProps) {
  return (
    <>
      <div className="space-y-4">
        {body.map((paragraph, pIdx) => (
          <p
            key={pIdx}
            className="text-[0.985rem] leading-[1.8] text-[#142c44]"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Numbered Steps */}
      {steps && steps.length > 0 && (
        <ol className="mt-5 space-y-2.5 rounded-xl border border-[#dce5ed] bg-[#f8fbfe] p-4 sm:p-5">
          {steps.map((step, sIdx) => (
            <li
              key={sIdx}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#142c44]"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#174f84] font-mono text-xs font-bold text-white">
                {sIdx + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      )}

      {/* Bullet Points */}
      {bullets && bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5 rounded-xl border border-[#dce5ed] bg-[#f8fbfe] p-4 sm:p-5">
          {bullets.map((bullet, bIdx) => (
            <li
              key={bIdx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#142c44]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2f75bd]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Responsive Comparison Table */}
      {table && (
        <div className="mt-6 overflow-hidden rounded-xl border border-[#dce5ed]">
          {table.caption && (
            <div className="border-b border-[#dce5ed] bg-[#f8fbfe] px-4 py-2.5 text-xs font-semibold text-[#0a2b4b]">
              {table.caption}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0a2b4b] text-white">
                  {table.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="px-4 py-3 font-semibold tracking-wide"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dce5ed] bg-white">
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#f8fbfe]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 text-[#142c44] ${
                          cIdx === 0 ? "font-semibold text-[#0a2b4b]" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Step-by-Step Mathematical Example */}
      {mathExample && (
        <div className="mt-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f8fbfe]">
          <div className="flex items-center gap-2 border-b border-[#dce5ed] bg-[#edf5fc] px-4 py-2.5 text-xs font-bold tracking-wide text-[#174f84] uppercase">
            <Calculator className="h-3.5 w-3.5" />
            <span>{mathExample.label || "Worked Example"}</span>
          </div>
          <div className="space-y-3 p-4 sm:p-5">
            <div className="rounded-lg border border-[#dce5ed] bg-white px-4 py-2.5 font-mono text-sm font-bold text-[#0a2b4b] sm:text-base">
              {mathExample.calculation}
            </div>

            {mathExample.steps && mathExample.steps.length > 0 && (
              <ol className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#334c64]">
                {mathExample.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#2f75bd]">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}

            <div className="inline-block rounded-lg border border-[#bbf7d0] bg-[#effaf3] px-3.5 py-1.5 font-mono text-sm font-bold text-[#15803d]">
              Final Answer: {mathExample.result}
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#425a70]">
              {mathExample.explanation}
            </p>
          </div>
        </div>
      )}

      {/* Subtle Blue Info / Tip Box */}
      {callout && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#cfe0f0] bg-[#f4f8fc] p-4 sm:p-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#174f84] text-white">
            {callout.variant === "note" ? (
              <Info className="h-4 w-4" />
            ) : (
              <Lightbulb className="h-4 w-4" />
            )}
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-[#174f84] uppercase">
              {callout.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#142c44]">
              {callout.text}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export function BlogArticleBody({ article, go }: BlogArticleBodyProps) {
  return (
    <article className="rounded-2xl border border-[#dce5ed] bg-white p-6 shadow-2xs sm:p-8 lg:p-10">
      {/* Editorial Lead & Introduction */}
      <div className="border-b border-[#dce5ed] pb-7">
        <div className="rounded-xl border-l-4 border-[#174f84] bg-[#f8fbfe] p-4 sm:p-5">
          <p className="text-base font-medium leading-relaxed text-[#0a2b4b] sm:text-lg">
            {article.lead}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {article.intro.map((para, idx) => (
            <p
              key={idx}
              className="text-[0.985rem] leading-[1.8] text-[#142c44]"
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Main H2 & H3 Sections */}
      <div className="divide-y divide-[#dce5ed]">
        {article.sections.map((section, idx) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 py-8 first:pt-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf5fc] font-mono text-xs font-bold text-[#174f84]">
                {idx + 1}
              </span>
              <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
                {section.heading}
              </h2>
            </div>

            <ContentBlocks
              body={section.body}
              bullets={section.bullets}
              steps={section.steps}
              table={section.table}
              mathExample={section.mathExample}
              callout={section.callout}
            />

            {/* Nested H3 Subsections */}
            {section.subsections && section.subsections.length > 0 && (
              <div className="mt-6 space-y-6 border-l-2 border-[#dce5ed] pl-4 sm:pl-6">
                {section.subsections.map((sub) => (
                  <div key={sub.id} id={sub.id} className="scroll-mt-24">
                    <h3 className="mb-3 text-lg font-bold tracking-tight text-[#174f84]">
                      {sub.heading}
                    </h3>
                    <ContentBlocks
                      body={sub.body}
                      bullets={sub.bullets}
                      steps={sub.steps}
                      table={sub.table}
                      mathExample={sub.mathExample}
                      callout={sub.callout}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Internal Links to SigFigLab Guides & Calculator */}
            {section.internalLinks && section.internalLinks.length > 0 && (
              <div className="mt-6 rounded-xl border border-[#dce5ed] bg-[#f8fbfe] p-4 sm:p-5">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174f84] uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Helpful SigFigLab Resources</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.internalLinks.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => go(link.page)}
                      className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#dce5ed] bg-white px-4 py-3 text-left transition-colors duration-200 hover:border-[#2f75bd] hover:bg-[#f4f8fc]"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-[#0a2b4b] group-hover:text-[#174f84]">
                          {link.label}
                        </span>
                        {link.description && (
                          <span className="mt-0.5 block text-xs text-[#546e87]">
                            {link.description}
                          </span>
                        )}
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#2f75bd] transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Conclusion / Key Takeaways */}
        <section id="conclusion" className="scroll-mt-24 pt-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf5fc] font-mono text-xs font-bold text-[#174f84]">
              {article.sections.length + 1}
            </span>
            <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
              {article.conclusion.heading}
            </h2>
          </div>

          <div className="space-y-4">
            {article.conclusion.summary.map((para, idx) => (
              <p
                key={idx}
                className="text-[0.985rem] leading-[1.8] text-[#142c44]"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[#cfe0f0] bg-[#f8fbfe] p-4 sm:p-5">
            <p className="text-xs font-bold tracking-wider text-[#174f84] uppercase">
              Key Takeaways
            </p>
            <ul className="mt-3 space-y-2.5">
              {article.conclusion.keyTakeaways.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#142c44]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </article>
  );
}
