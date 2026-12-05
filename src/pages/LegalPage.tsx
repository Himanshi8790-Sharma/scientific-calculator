// import React, { useEffect, useState } from "react";
// import { PageHero } from "../components/common/PageHero";
// import { Icon } from "../components/common/Icons";
// import { pageTitles } from "../data/navigation";
// import { legalContent } from "../data/legal";
// import type { LegalKind, Page } from "../types";

// interface LegalPageProps {
//   kind: LegalKind;
//   go?: (page: Page) => void;
// }

// export function LegalPage({ kind, go }: LegalPageProps) {
//   const data = legalContent[kind];
//   const [activeSection, setActiveSection] = useState(0);
//   const [copiedLink, setCopiedLink] = useState(false);
//   const [copiedEmail, setCopiedEmail] = useState(false);

//   // Reset active section highlight when switching between policy documents
//   useEffect(() => {
//     setActiveSection(0);
//   }, [kind]);

//   // Active section scroll spy
//   useEffect(() => {
//     const handleScroll = () => {
//       for (let i = data.sections.length - 1; i >= 0; i--) {
//         const el = document.getElementById(`section-${i}`);
//         if (el && el.getBoundingClientRect().top <= 180) {
//           setActiveSection(i);
//           return;
//         }
//       }
//       setActiveSection(0);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     handleScroll();
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [data.sections, kind]);

//   const handleCopyLink = () => {
//     navigator.clipboard?.writeText(window.location.href).catch(() => {});
//     setCopiedLink(true);
//     setTimeout(() => setCopiedLink(false), 2000);
//   };

//   const handleCopyEmail = () => {
//     navigator.clipboard?.writeText("legal@sigfiglab.com").catch(() => {});
//     setCopiedEmail(true);
//     setTimeout(() => setCopiedEmail(false), 2000);
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   const handleScrollToSection = (index: number) => {
//     const el = document.getElementById(`section-${index}`);
//     if (el) {
//       el.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//     setActiveSection(index);
//   };

//   const legalTabs: { kind: LegalKind; label: string; icon: string }[] = [
//     { kind: "privacy", label: "Privacy Policy", icon: "shield" },
//     { kind: "disclaimer", label: "Disclaimer", icon: "info" },
//     { kind: "terms", label: "Terms & Conditions", icon: "scale" },
//     { kind: "cookie-policy", label: "Cookie Policy", icon: "cookie" },
//   ];

//   const currentIcon =
//     kind === "privacy"
//       ? "shield"
//       : kind === "terms"
//         ? "scale"
//         : kind === "cookie-policy"
//           ? "cookie"
//           : "info";

//   return (
//     <div className="min-h-screen bg-[#fafcff]">
//       <PageHero
//         eyebrow="Compliance & Legal Center"
//         title={pageTitles[kind]}
//         text={data.intro}
//         icon={<Icon name={currentIcon} size={15} />}
//       />

//       <main className="site-container -mt-6 pt-12">
        

//         {/* Main Content Layout */}
//         <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
//           {/* Sticky On-Page Nav Sidebar */}
//           <aside className="h-fit space-y-5 lg:sticky lg:top-24">
//             <div className="rounded-2xl border border-blue-100/80 bg-white p-5 shadow-xs">
//               <div className="flex items-center justify-between border-b border-slate-100 pb-3">
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#e7f2fc] text-[#174f84]">
//                     <Icon name="book" size={13} />
//                   </span>
//                   <span className="text-xs font-bold uppercase tracking-wider text-[#102e50]">
//                     On This Page
//                   </span>
//                 </div>
//                 <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
//                   {data.sections.length} clauses
//                 </span>
//               </div>

//               <nav aria-label="On this page" className="mt-4 space-y-1">
//                 {data.sections.map((section, i) => {
//                   const isCurrent = activeSection === i;
//                   return (
//                     <button
//                       key={section.title}
//                       type="button"
//                       onClick={() => handleScrollToSection(i)}
//                       className={`group flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-all ${
//                         isCurrent
//                           ? "bg-[#eaf3fc] font-semibold text-[#145388] shadow-xs"
//                           : "font-medium text-slate-600 hover:bg-[#f4f8fc] hover:text-[#185891]"
//                       }`}
//                     >
//                       <span
//                         className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded font-mono text-[10px] transition-colors ${
//                           isCurrent
//                             ? "bg-[#174f84] text-white"
//                             : "bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-[#174f84]"
//                         }`}
//                       >
//                         {i + 1}
//                       </span>
//                       <span className="leading-snug">{section.title}</span>
//                     </button>
//                   );
//                 })}
//               </nav>
//             </div>

//             {/* Document Metadata Pill Box */}
//             <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 text-xs text-slate-500 shadow-xs">
//               <div className="flex items-center gap-2 font-semibold text-[#102e50]">
//                 <Icon name="shield" size={14} className="text-[#1f64a3]" />
//                 <span>Document Status</span>
//               </div>
//               <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
//                 <span>Standard</span>
//                 <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
//                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
//                   Active &amp; Binding
//                 </span>
//               </div>
//               <div className="flex items-center justify-between text-[11px]">
//                 <span>Version</span>
//                 <span className="font-mono font-medium text-slate-700">v2.4 (2025)</span>
//               </div>
//               <div className="flex items-center justify-between text-[11px]">
//                 <span>Jurisdiction</span>
//                 <span className="font-medium text-slate-700">Universal STEM</span>
//               </div>
//             </div>
//           </aside>

//           {/* Legal Document Content */}
//           <article className="space-y-6">
//             {/* Header timestamp banner */}
//             <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100/70 bg-[#eff6fd]/70 px-4 py-3 text-xs">
//               <div className="flex items-center gap-2 font-medium text-[#174f84]">
//                 <Icon name="clock" size={14} />
//                 <span>
//                   Last updated &amp; verified: <strong>May 15, 2025</strong>
//                 </span>
//               </div>
//               {/* <span className="text-[11px] text-slate-400">
//                 Standard Revision Reference ID:{" "}
//                 <code className="font-mono font-semibold text-slate-600">SFL-LEG-2025A</code>
//               </span> */}
//             </div>

//             {/* Document Sections */}
//             {data.sections.map((section, i) => (
//               <section
//                 id={`section-${i}`}
//                 key={section.title}
//                 className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-colors hover:border-blue-200 sm:p-7 lg:p-8"
//               >
//                 <div className="flex items-center gap-2.5">
//                   <span className="inline-flex items-center gap-1 rounded-md bg-[#edf5fc] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#174f84]">
//                     Section {i < 9 ? `0${i + 1}` : i + 1}
//                   </span>
//                 </div>

//                 <h2 className="mt-3 text-lg font-bold tracking-tight text-[#0a2b4b] sm:text-xl">
//                   {section.title}
//                 </h2>

//                 <div className="mt-3.5 space-y-3.5">
//                   {section.paragraphs.map((paragraph, pIdx) => (
//                     <p
//                       key={pIdx}
//                       className="text-[0.9125rem] leading-[1.78] text-slate-600 sm:text-[0.9375rem]"
//                     >
//                       {paragraph}
//                     </p>
//                   ))}
//                 </div>

//                 {section.bullets && section.bullets.length > 0 && (
//                   <ul className="mt-4 space-y-2.5 rounded-xl border border-slate-100 bg-[#f8fbfe] p-4 sm:p-5">
//                     {section.bullets.map((bullet, bIdx) => (
//                       <li
//                         key={bIdx}
//                         className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-slate-600 sm:text-[0.9rem]"
//                       >
//                         <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174f84]" />
//                         <span>{bullet}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </section>
//             ))}

//             {/* Questions or Concerns Contact Box */}
//             <div className="mt-10 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-white to-[#f4f9fe] p-6 shadow-xs sm:p-7 lg:p-8">
//               <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#174f84] text-white shadow-xs">
//                   <Icon name="mail" size={20} />
//                 </div>
//                 <div className="flex-1">
//                   <h2 className="text-base font-bold text-[#0a2b4b]">
//                     Questions or institutional concerns?
//                   </h2>
//                   <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
//                     If you have questions about this policy or institutional terms, contact our legal counsel at:{" "}
//                     <a
//                       href="mailto:legal@sigfiglab.com"
//                       className="font-semibold text-[#174f84] underline decoration-blue-200 underline-offset-2 hover:decoration-[#174f84]"
//                     >
//                       legal@sigfiglab.com
//                     </a>
//                   </p>

//                   <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
//                     <a
//                       href="mailto:legal@sigfiglab.com"
//                       className="button-primary px-4 py-2 text-xs"
//                     >
//                       <Icon name="mail" size={14} />
//                       <span>Email Legal Counsel</span>
//                     </a>
//                     <button
//                       type="button"
//                       onClick={handleCopyEmail}
//                       className="button-secondary px-4 py-2 text-xs"
//                     >
//                       <Icon
//                         name={copiedEmail ? "check" : "copy"}
//                         size={14}
//                         className={copiedEmail ? "text-emerald-600" : ""}
//                       />
//                       <span>{copiedEmail ? "Copied: legal@sigfiglab.com" : "Copy Email"}</span>
//                     </button>
//                     <span className="text-[11px] text-slate-400">
//                       Typical reply time: 24–48 business hours
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </article>
//         </div>
//       </main>
//     </div>
//   );
// }
import React, { useState } from "react";
import { PageHero } from "../components/common/PageHero";
import { Icon } from "../components/common/Icons";
import { pageTitles } from "../data/navigation";
import { legalContent } from "../data/legal";
import type { LegalKind, Page } from "../types";

interface LegalPageProps {
  kind: LegalKind;
  go?: (page: Page) => void;
}

export function LegalPage({ kind, go }: LegalPageProps) {
  const data = legalContent[kind];
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentIcon =
    kind === "privacy"
      ? "shield"
      : kind === "terms"
        ? "scale"
        : kind === "cookie-policy"
          ? "cookie"
          : "info";

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("legal@sigfiglab.com").catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        eyebrow="Compliance & Legal Center"
        title={pageTitles[kind]}
        text={data.intro}
        icon={<Icon name={currentIcon} size={15} />}
      />

      <main className="site-container px-4 pt-8 sm:px-6 sm:pt-10">
        <div className="mx-auto max-w-4xl">

          {/* Last Updated */}
          <div className="mb-7 flex flex-wrap items-center gap-2 border-b border-[#dce5ed] pb-4 text-xs text-[#607184] sm:text-sm">
            <Icon name="clock" size={15} className="text-[#174f84]" />
            <span>
              Last updated: <strong className="font-semibold text-[#0a2b4b]">May 15, 2025</strong>
            </span>
          </div>

          {/* Legal Sections */}
          <div className="space-y-7 sm:space-y-8">
            {data.sections.map((section, index) => (
              <section
                key={section.title}
                className="border-b border-[#e6edf3] pb-7 last:border-0 last:pb-0 sm:pb-8"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fb] text-xs font-bold text-[#174f84]">
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold tracking-tight text-[#0a2b4b] sm:text-xl">
                      {section.title}
                    </h2>

                    <div className="mt-3 space-y-3">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm leading-7 text-[#607184] sm:text-[15px]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-sm leading-6 text-[#607184] sm:text-[15px]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Contact Section */}
          {/* <div className="mt-9 rounded-2xl border border-[#dce5ed] bg-[#f5f9fd] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174f84] text-white">
                <Icon name="mail" size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-bold text-[#0a2b4b] sm:text-lg">
                  Have Questions?
                </h2>

                <p className="mt-1.5 text-sm leading-6 text-[#607184]">
                  If you have any questions or concerns regarding this document,
                  feel free to contact our team at{" "}
                  <a
                    href="mailto:legal@sigfiglab.com"
                    className="font-semibold text-[#174f84] hover:underline"
                  >
                    legal@sigfiglab.com
                  </a>
                  .
                </p>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#174f84] transition-colors hover:text-[#0a2b4b]"
                >
                  <Icon
                    name={copiedEmail ? "check" : "copy"}
                    size={15}
                  />
                  {copiedEmail ? "Email Copied" : "Copy Email Address"}
                </button>
              </div>
            </div>
          </div> */}

        </div>
      </main>
    </div>
  );
}
