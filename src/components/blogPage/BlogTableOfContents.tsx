import React, { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  List,
  Share2,
} from "lucide-react";
import { BlogArticleContent } from "../../data/blog";

interface TocEntry {
  id: string;
  label: string;
  level: 2 | 3;
  number?: string;
}

interface BlogTableOfContentsProps {
  article: BlogArticleContent;
  readingTime: string;
  publishedDate: string;
  updatedDate: string;
}

export function BlogTableOfContents({
  article,
  readingTime,
  publishedDate,
  updatedDate,
}: BlogTableOfContentsProps) {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const tocEntries = useMemo<TocEntry[]>(() => {
    const items: TocEntry[] = [];
    article.sections.forEach((sec, idx) => {
      items.push({
        id: sec.id,
        label: sec.heading,
        level: 2,
        number: idx < 9 ? `0${idx + 1}` : `${idx + 1}`,
      });
      if (sec.subsections) {
        sec.subsections.forEach((sub) => {
          items.push({
            id: sub.id,
            label: sub.heading,
            level: 3,
          });
        });
      }
    });
    items.push({
      id: "conclusion",
      label: article.conclusion.heading,
      level: 2,
      number:
        article.sections.length + 1 < 10
          ? `0${article.sections.length + 1}`
          : `${article.sections.length + 1}`,
    });
    return items;
  }, [article]);

  const [activeId, setActiveId] = useState<string>(
    () => tocEntries[0]?.id || "",
  );

  useEffect(() => {
    setActiveId(tocEntries[0]?.id || "");
  }, [tocEntries]);

  useEffect(() => {
    const handleScroll = () => {
      const offsetThreshold = 150;
      let currentId = tocEntries[0]?.id || "";

      for (const entry of tocEntries) {
        const el = document.getElementById(entry.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offsetThreshold) {
            currentId = entry.id;
          }
        }
      }

      setActiveId(currentId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocEntries]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
    setMobileOpen(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      {/* Table of Contents */}
      <div className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between gap-2 lg:cursor-default"
        >
          <span className="flex items-center gap-2">
            <List className="h-4 w-4 text-[#174f84]" />
            <span className="text-xs font-bold tracking-wider text-[#0a2b4b] uppercase">
              Table of Contents
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#174f84] transition-transform duration-200 lg:hidden ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <nav
          aria-label="Article table of contents"
          className={`mt-3 border-t border-[#dce5ed] pt-3 ${
            mobileOpen ? "block" : "hidden lg:block"
          }`}
        >
          <ul className="space-y-1">
            {tocEntries.map((entry) => {
              const isActive = activeId === entry.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => handleScrollTo(entry.id)}
                    className={`flex w-full cursor-pointer items-start gap-2 rounded-lg text-left transition-colors duration-150 ${
                      entry.level === 3
                        ? "py-1.5 pr-2 pl-6 text-[0.78rem]"
                        : "px-2.5 py-2 text-[0.82rem] font-medium"
                    } ${
                      isActive
                        ? "bg-white font-semibold text-[#174f84] shadow-2xs ring-1 ring-[#dce5ed]"
                        : "text-[#36516b] hover:bg-white/80 hover:text-[#174f84]"
                    }`}
                  >
                    {entry.level === 2 ? (
                      <span
                        className={`mt-0.5 shrink-0 font-mono text-[0.7rem] font-bold ${
                          isActive ? "text-[#2f75bd]" : "text-[#6b849b]"
                        }`}
                      >
                        {entry.number}
                      </span>
                    ) : (
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isActive ? "bg-[#2f75bd]" : "bg-[#b8cadb]"
                        }`}
                      />
                    )}
                    <span className="flex-1 leading-snug">{entry.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Article Details & Share */}
      {/* <div className="rounded-2xl border border-[#dce5ed] bg-white p-4 sm:p-5">
        <p className="text-xs font-bold tracking-wider text-[#546e87] uppercase">
          Article Summary
        </p>

        <dl className="mt-3 space-y-2.5 text-xs">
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
              Updated
            </dt>
            <dd className="font-semibold text-[#0a2b4b]">{updatedDate}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleCopyLink}
          className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors duration-200 ${
            copied
              ? "border-[#bbf7d0] bg-[#effaf3] text-[#15803d]"
              : "border-[#dce5ed] bg-[#f8fbfe] text-[#174f84] hover:border-[#2f75bd] hover:bg-white"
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
      </div> */}
    </aside>
  );
}
