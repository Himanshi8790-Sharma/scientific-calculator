import React, { useState } from "react";
import { Calendar, Check, ChevronRight, Clock, List, Share2 } from "lucide-react";
import { BlogArticleSection } from "../../data/blog";

interface BlogTableOfContentsProps {
  sections: BlogArticleSection[];
  readingTime: string;
  publishedDate: string;
  updatedDate: string;
}

export function BlogTableOfContents({
  sections,
  readingTime,
  publishedDate,
  updatedDate,
}: BlogTableOfContentsProps) {
  const [copied, setCopied] = useState(false);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyLink = () => {
    if (navigator.clipboard && window.location) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      {/* Table of Contents Box */}
      <div className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-5 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#e2ebf3] pb-3">
          <List className="h-4 w-4 text-[#185891]" />
          <h2 className="text-sm font-bold tracking-wide text-[#0a2b4b] uppercase">
            Table of Contents
          </h2>
        </div>

        <nav aria-label="Article table of contents" className="mt-3.5 space-y-1.5">
          {sections.map((section, idx) => (
            <button
              key={section.id}
              type="button"
              onClick={() => handleScrollTo(section.id)}
              className="group flex w-full cursor-pointer items-start gap-2 rounded-lg px-2.5 py-2 text-left text-[0.8125rem] font-medium text-[#36516b] transition-all duration-200 hover:bg-white hover:text-[#174f84] hover:shadow-2xs"
            >
              <span className="mt-0.5 shrink-0 text-[0.72rem] font-bold text-[#2f75bd]">
                0{idx + 1}
              </span>
              <span className="flex-1 leading-snug">{section.heading}</span>
              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            </button>
          ))}
        </nav>
      </div>

      {/* Article Details & Share */}
      <div className="rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-xs">
        <h3 className="text-xs font-bold tracking-wider text-[#546e87] uppercase">
          Article Details
        </h3>

        <dl className="mt-3.5 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 text-[#425a70]">
            <dt className="inline-flex items-center gap-1.5 text-[#5e768d]">
              <Clock className="h-3.5 w-3.5 text-[#2f75bd]" />
              Reading Time
            </dt>
            <dd className="font-semibold text-[#0a2b4b]">{readingTime}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 text-[#425a70]">
            <dt className="inline-flex items-center gap-1.5 text-[#5e768d]">
              <Calendar className="h-3.5 w-3.5 text-[#2f75bd]" />
              Published
            </dt>
            <dd className="font-semibold text-[#0a2b4b]">{publishedDate}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 text-[#425a70]">
            <dt className="inline-flex items-center gap-1.5 text-[#5e768d]">
              <Calendar className="h-3.5 w-3.5 text-[#15803d]" />
              Last Updated
            </dt>
            <dd className="font-semibold text-[#0a2b4b]">{updatedDate}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleCopyLink}
          className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
            copied
              ? "border-[#bbf7d0] bg-[#effaf3] text-[#15803d]"
              : "border-[#d4e1ed] bg-[#f4f8fc] text-[#174f84] hover:border-[#2f75bd] hover:bg-white"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>Copy Article Link</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
