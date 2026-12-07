import React from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import type { Page } from "../../types";

interface AboutContactFeedbackFoldProps {
  go: (p: Page) => void;
}

export function AboutContactFeedbackFold({
  go,
}: AboutContactFeedbackFoldProps) {
  return (
    <section className="overflow-hidden px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#dce5ed] bg-white p-5 shadow-sm sm:p-8 lg:rounded-[28px] lg:p-11">
          {/* Subtle Decorative Shape */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#f0f6fc] opacity-70 blur-3xl" />

          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_0.9fr] md:gap-8 lg:gap-14">
            {/* Left Content */}
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-[#f4f8fc] px-3.5 py-2">
                <Sparkles size={15} className="text-[#2f75bd]" />
                <span className="text-xs font-semibold tracking-wide text-[#185891]">
                  Your Thoughts Matter to Us
                </span>
              </div>

              <h2 className="max-w-lg text-3xl font-bold leading-[1.15] tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[42px]">
                Let's Make Learning
                <span className="mt-1 block text-[#2f75bd]">
                  Better Together.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#607184] sm:text-base">
                Do you have an idea, question, or suggestion? That's a great
                idea, and we'd love to hear from you. Your feedback is
                invaluable as we strive to make our calculator more useful and
                refine our learning materials.
              </p>

              <button
                type="button"
                onClick={() => go("contact")}
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0d3c6a] hover:shadow-lg sm:w-auto"
              >
                Get in Touch
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {/* Supporting Note */}
              <div className="mt-8 flex max-w-md items-start gap-3 border-t border-[#dce5ed] pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f6fc] text-[#185891]">
                  <MessageCircle size={19} />
                </div>

                <div className="pt-1">
                  <p className="text-sm font-bold text-[#0a2b4b]">
                    We Value Your Ideas
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#607184] sm:text-sm">
                    Each message presents a chance to make learning significant
                    numbers easier and more effective.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative min-w-0 pb-5 sm:pb-6 md:pb-0">
              <div className="relative overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc]">
                <img
                  src="/images/about-contact.jpg"
                  alt="Modern workspace with a laptop and desk"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105 sm:aspect-[5/4] md:aspect-[4/5] lg:aspect-[5/4]"
                />
              </div>

              {/* Floating Caption */}
              <div className="absolute -bottom-1 left-3 right-3 flex items-center gap-3 rounded-xl border border-[#dce5ed] bg-white p-3 shadow-lg sm:bottom-3 sm:left-5 sm:right-5 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#185891]">
                  <MessageCircle size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0a2b4b]">
                    Let's Talk
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-[#607184]">
                    Questions & suggestions? We are always happy to see your
                    feedback!
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="ml-auto shrink-0 text-[#2f75bd]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}