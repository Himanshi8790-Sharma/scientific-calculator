import React from "react";
import {
  HelpCircle,
  Search,
  MessageCircleQuestion,
  BookOpen,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface FAQHeroFoldProps {
  query: string;
  setQuery: (value: string) => void;
}

export function FAQHeroFold({ query, setQuery }: FAQHeroFoldProps) {
  return (
    <section className="relative overflow-hidden bg-[#f5f9fd] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#dceaf7]" />
      <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#dceaf7]" />
      <div className="pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#e7f1fb]/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* Left Content */}
        <div className="text-center lg:text-left">
  <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#185891] shadow-sm">
    <HelpCircle size={15} />
    Help Center
  </span>

  <h1 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[48px]">
    Questions?
    <span className="mt-1 block text-[#2f75bd]">
      We've Got Answers.
    </span>
  </h1>

  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#607184] sm:text-base lg:mx-0">
    Find quick and clear answers to common questions about significant
    figures, rounding rules, calculations, and using SigFigLab.
  </p>

  {/* Help Topics */}
  <div className="mt-7">
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.13em] text-[#7890a8]">
      Explore Help Topics
    </p>

    <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
      {[
        "Significant Figures",
        "Rounding Rules",
        "Arithmetic Operations",
      ].map((topic, index) => (
        <span
          key={topic}
          className="inline-flex items-center gap-2 rounded-lg border border-[#dce5ed] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#385d7e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a9c9e5] hover:bg-[#edf5fc] hover:text-[#174f84]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#edf5fc] text-[10px] font-bold text-[#2f75bd]">
            0{index + 1}
          </span>
          {topic}
        </span>
      ))}
    </div>
  </div>
</div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-[26px] border border-[#dce5ed] bg-white p-5 shadow-[0_18px_50px_rgba(16,46,80,0.08)] sm:p-7">
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-[#edf1f5] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#185891]">
                  <MessageCircleQuestion size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#102e50]">
                    How Can We Help?
                  </h3>
                  <p className="mt-1 text-xs text-[#8a9aaa]">
                    Explore helpful answers
                  </p>
                </div>
              </div>

              <Sparkles size={19} className="text-[#2f75bd]" />
            </div>

            {/* FAQ Preview Items */}
            <div className="space-y-3 py-5">
              <div className="flex items-center gap-3 rounded-xl border border-[#e5edf5] bg-[#f8fbfe] p-3.5 transition hover:border-[#c9dced]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#185891] shadow-sm">
                  <BookOpen size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#102e50] sm:text-sm">
                    Understanding Significant Figures
                  </p>
                  <p className="mt-1 text-[11px] text-[#8a9aaa]">
                    Learn the basic rules and concepts
                  </p>
                </div>
                <ArrowRight size={15} className="shrink-0 text-[#8aa8c4]" />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#e5edf5] bg-[#f8fbfe] p-3.5 transition hover:border-[#c9dced]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#185891] shadow-sm">
                  <HelpCircle size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#102e50] sm:text-sm">
                    Rounding & Calculation Rules
                  </p>
                  <p className="mt-1 text-[11px] text-[#8a9aaa]">
                    Find answers to common problems
                  </p>
                </div>
                <ArrowRight size={15} className="shrink-0 text-[#8aa8c4]" />
              </div>
            </div>

            {/* Bottom Note */}
            <div className="flex items-center gap-2.5 rounded-xl bg-[#edf5fc] px-4 py-3">
              <Sparkles size={16} className="shrink-0 text-[#2f75bd]" />
              <p className="text-xs leading-5 text-[#526e88]">
                Clear explanations to make learning easier.
              </p>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -right-2 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dce5ed] bg-white text-[#185891] shadow-md sm:-right-5 sm:-top-5">
            <HelpCircle size={22} />
          </div>
        </div>
      </div>
    </section>
  );
}