
// import React, { useState } from "react";
// import {
//   ArrowRight,
//   Calculator,
//   ChevronDown,
//   Mail,
// } from "lucide-react";

// import type { Page } from "../types";
// import { faqs } from "../data/faqs";
// import { FaqOverviewFold } from "../components/faqPage/FaqOverviewFold";
// import { FAQHeroFold } from "@/components/faq/FAQHeroFold";

// interface FaqPageProps {
//   go?: (p: Page) => void;
// }

// export function FaqPage({ go }: FaqPageProps) {
//   const [openIndex, setOpenIndex] = useState<number | null>(0);
//   const [query, setQuery] = useState("");

//   const filteredFaqs = faqs.filter(
//     (item) =>
//       item.question.toLowerCase().includes(query.trim().toLowerCase()) ||
//       item.answer.toLowerCase().includes(query.trim().toLowerCase()),
//   );

//   const toggleAccordion = (index: number) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <main className="bg-white">
//       {/* FAQ Hero */}
//       <FAQHeroFold query={query} setQuery={setQuery} />

//       {/* Brief Overview Component */}
//       {/* <FaqOverviewFold /> */}

//       {/* FAQ Accordion Section */}
//       <section className=" px-4 py-10 sm:px-6 ">
//         <div className="mx-auto max-w-4xl">
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
//             <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
//               Browse All Questions
//             </h2>

//             <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-[#185891]">
//               {filteredFaqs.length}{" "}
//               {filteredFaqs.length === 1 ? "topic" : "topics"}
//             </span>
//           </div>

//           {filteredFaqs.length === 0 ? (
//             <div className="rounded-2xl border border-[#dce5ed] bg-white p-8 text-center">
//               <p className="text-sm font-semibold text-[#0a2b4b]">
//                 No matching questions found for &ldquo;{query}&rdquo;.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setQuery("");
//                   setOpenIndex(0);
//                 }}
//                 className="mt-3 text-xs font-semibold text-[#174f84] hover:underline"
//               >
//                 Clear search filter
//               </button>
//             </div>
//           ) : (
//             <div className="space-y-3.5">
//               {filteredFaqs.map((item, i) => {
//                 const isOpen = openIndex === i;
//                 const indexNumber = i + 1;

//                 return (
//                   <div
//                     key={item.question}
//                     className={`group overflow-hidden rounded-2xl border transition-all duration-200 ${
//                       isOpen
//                         ? "border-blue-300 bg-white shadow-sm ring-1 ring-blue-100"
//                         : "border-[#dce5ed] bg-white hover:border-blue-200"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => toggleAccordion(i)}
//                       aria-expanded={isOpen}
//                       className="flex w-full items-center justify-between gap-4 p-5 text-left focus:outline-none sm:p-6"
//                     >
//                       <div className="flex items-center gap-3.5 sm:gap-4">
//                         <span
//                           className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-colors ${
//                             isOpen
//                               ? "border-[#174f84] bg-[#174f84] text-white"
//                               : "border-blue-100 bg-[#edf5fc] text-[#174f84]"
//                           }`}
//                         >
//                           {indexNumber < 10 ? `0${indexNumber}` : indexNumber}
//                         </span>

//                         <span className="text-sm font-semibold leading-snug text-[#0a2b4b] sm:text-base">
//                           {item.question}
//                         </span>
//                       </div>

//                       <span
//                         className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 ${
//                           isOpen
//                             ? "rotate-180 border-[#174f84] bg-[#174f84] text-white"
//                             : "border-blue-100 bg-[#f8fbfe] text-[#174f84]"
//                         }`}
//                       >
//                         <ChevronDown size={16} />
//                       </span>
//                     </button>

//                     {isOpen && (
//                       <div className="border-t border-slate-100 bg-[#fbfdff] px-5 pb-5 pt-3.5 sm:px-6">
//                         <p className="text-xs leading-relaxed text-[#607184] sm:text-sm">
//                           {item.answer}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Bottom CTA */}
//       <section className="site-container pt-8 ">
//         <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2d4d] via-[#123d63] to-[#164b73] px-6 py-10 text-center text-white shadow-lg sm:rounded-[28px] sm:px-10 sm:py-12">
//           <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.08]" />
//           <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/[0.06]" />

//           <div className="relative z-10 mx-auto max-w-2xl">
//             <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
//               Still Have Questions About Precision?
//             </h2>

//             <p className="mx-auto mt-2.5 max-w-xl text-xs text-blue-100/80 sm:text-base">
//               Can't find what you're looking for? Reach out to our team or test
//               your numbers directly in our step-by-step calculator.
//             </p>

//             {go && (
//               <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
//                 <button
//                   type="button"
//                   onClick={() => go("home")}
//                   className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#102e50] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50 sm:w-auto"
//                 >
//                   <Calculator size={16} />
//                   Try the Calculator
//                   <ArrowRight size={15} />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go("contact")}
//                   className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
//                 >
//                   <Mail size={16} />
//                   Contact Our Team
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }



import React, { useState } from "react";
import type { Page } from "../types";
import { PageHero } from "../components/common/PageHero";
import { Icon } from "../components/common/Icons";
import { faqs } from "../data/faqs";

interface FaqPageProps {
  go?: (p: Page) => void;
}

export function FaqPage({ go }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <PageHero
        eyebrow="Help center"
        title="Frequently asked questions"
        text="Quick, clear answers to the questions STEM learners and educators ask most."
        icon={<Icon name="info" size={14} />}
      />

      <main className="site-container pt-12 ">
        <div className="mx-auto max-w-3xl">
          {/* FAQ Accordion List - Starts directly below hero */}
          <section className="space-y-3.5">
            {faqs.map((item, i) => {
              const isOpen = openIndex === i;
              const indexNumber = i + 1;

              return (      
                <div
                  key={item.question}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen
                    ? "border-blue-200/90 bg-gradient-to-b from-white to-[#fbfdff] shadow-[0_10px_28px_rgba(15,45,80,0.06)]"
                    : "border-slate-200/90 bg-white shadow-2xs hover:border-slate-300"
                    }`}
                >
                  <button
                    onClick={() => toggleAccordion(i)}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors duration-200 ${isOpen
                          ? "bg-[#102e50] text-white shadow-2xs"
                          : "bg-blue-50 text-blue-700 border border-blue-100/60"
                          }`}
                      >
                        {indexNumber < 10 ? `0${indexNumber}` : indexNumber}
                      </span>

                      <span className="text-[15px] sm:text-base font-semibold text-[#102e50] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${isOpen
                        ? "bg-blue-100/70 text-blue-800 rotate-180"
                        : "bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"
                        }`}
                    >
                      <Icon name="down" size={16} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100/80 px-5 sm:px-6 pt-3.5 pb-6 animate-in fade-in duration-200">
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* Bottom Help Desk Card */}
          <section className="relative mt-16 overflow-hidden rounded-[28px] border border-blue-100/80 bg-gradient-to-br from-[#f0f6fd] via-[#f7faff] to-white p-7 sm:p-10 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm border border-blue-100">
              <Icon name="mail" size={20} />
            </div>

            <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#102e50]">
              Still have questions about precision?
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-slate-600">
              Can't find what you're looking for? Reach out to our STEM team or test your numbers directly in our step-by-step interactive calculator.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {go && (
                <button
                  onClick={() => go("calculator")}
                  className="button-primary px-6 py-3 shadow-md"
                >
                  <Icon name="calculator" size={16} />
                  <span>Try the calculator</span>
                  <Icon name="arrow" size={15} />
                </button>
              )}

              {go && (
                <button
                  onClick={() => go("contact")}
                  className="button-secondary px-5 py-3 shadow-2xs"
                >
                  <Icon name="mail" size={16} />
                  <span>Contact our team</span>
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-emerald-600" />
                Verified STEM explanations
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
              <span className="flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-emerald-600" />
                Zero tracking & 100% private
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
              <span className="flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-emerald-600" />
                Fast educator support
              </span>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
