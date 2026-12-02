import React from "react";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";

const guides = [
  {
    category: "SIG FIG BASICS",
    readTime: "4 MIN READ",
    title: "Understanding Significant Figures",
    description:
      "Learn how to identify significant digits and understand which numbers matter in a calculation.",
    type: "basics",
    link: "#significant-figures",
  },
  {
    category: "ROUNDING RULES",
    readTime: "5 MIN READ",
    title: "How to Round Numbers Correctly",
    description:
      "Understand rounding rules with simple examples and get accurate results every time.",
    type: "rounding",
    link: "#rounding-rules",
  },
  {
    category: "SCIENTIFIC NOTATION",
    readTime: "5 MIN READ",
    title: "Making Sense of Scientific Notation",
    description:
      "Explore how very large and very small numbers can be represented in a simpler way.",
    type: "notation",
    link: "#scientific-notation",
  },
];

function GuideVisual({ type }: { type: string }) {
  return (
    <div className="relative flex h-[145px] items-center justify-center overflow-hidden rounded-t-2xl bg-[#eaf3fb]">
      {type === "basics" && (
        <div className="rounded-xl border border-[#dce7f1] bg-white px-7 py-5 shadow-sm">
          <p className="mb-2 text-xs font-semibold text-[#607184]">
            SIGNIFICANT DIGITS
          </p>
          <div className="text-3xl font-bold tracking-wider text-[#174f84]">
            00<span className="text-[#2f75bd]">456</span>0
          </div>
          <div className="mt-3 flex gap-2">
            {[1, 2, 3, 4].map((item) => (
              <span
                key={item}
                className="h-1.5 w-7 rounded-full bg-[#2f75bd]"
              />
            ))}
          </div>
        </div>
      )}

      {type === "rounding" && (
        <div className="rounded-xl border border-[#dce7f1] bg-white p-5 shadow-sm">
          <p className="mb-3 text-xs font-semibold text-[#607184]">
            ROUNDING EXAMPLE
          </p>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-[#142c44]">3.456</span>
            <span className="text-[#2f75bd]">→</span>
            <span className="text-2xl font-bold text-[#174f84]">3.5</span>
          </div>
          <p className="mt-2 text-xs text-[#607184]">
            Rounded to 2 significant figures
          </p>
        </div>
      )}

      {type === "notation" && (
        <div className="rounded-xl border border-[#dce7f1] bg-white px-7 py-5 shadow-sm">
          <p className="mb-3 text-xs font-semibold text-[#607184]">
            SCIENTIFIC NOTATION
          </p>
          <div className="text-2xl font-bold text-[#174f84]">
            4.56 × 10<sup className="text-sm">-3</sup>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#eaf3fb]">
            <div className="h-full w-2/3 rounded-full bg-[#2f75bd]" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function GuidesSection() {
  return (
    // <section className="bg-[#f4f8fc] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
    <section className="relative overflow-hidden bg-white px-4 py-10 sm:px-6 lg:px-10 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e4eff9] px-3 py-1.5 text-xs font-semibold text-[#174f84]">
              <BookOpen size={14} />
              LEARN & EXPLORE
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-[#102e50] sm:text-4xl">
              Helpful Guides
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#607184] sm:text-base">
              Simple guides to help you understand significant figures,
              rounding, and scientific notation.
            </p>
          </div>

          <a
            href="#all-guides"
            className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-5 py-2.5 text-sm font-semibold text-[#174f84] transition hover:border-[#2f75bd] hover:bg-[#edf5fc]"
          >
            View all guides
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Guide Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide, index) => (
            <article
              key={guide.title}
              className="group overflow-hidden rounded-2xl border border-[#dce5ed] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#b9d3ea] hover:shadow-xl hover:shadow-[#174f84]/10"
            >
              <GuideVisual type={guide.type} />

              <div className="flex min-h-[245px] flex-col p-5 sm:p-6">

                <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-wide text-[#2f75bd]">
                  <span>{guide.category}</span>
                  <span className="text-[#aab8c6]">•</span>
                  <span className="flex items-center gap-1 text-[#8190a0]">
                    <Clock3 size={12} />
                    {guide.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#142c44] transition-colors group-hover:text-[#2f75bd]">
                  {guide.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#607184]">
                  {guide.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#edf1f5] pt-4">
                  <span className="text-xs font-medium text-[#8190a0]">
                    SigFigLab Guides
                  </span>

                  <a
                    href="/how-it-works"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#2472ae] transition-all hover:gap-2"
                  >
                    Read guide
                    <ArrowUpRight size={15} />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}