import React from "react";
import { ArrowRight } from "lucide-react";
import type { Page } from "../../types";

interface AboutContactFeedbackFoldProps {
  go: (p: Page) => void;
}

export function AboutContactFeedbackFold({ go }: AboutContactFeedbackFoldProps) {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-8 lg:p-10 shadow-2xs md:grid-cols-2 lg:gap-12">
          {/* Left Copy & CTA */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              We Value Your Feedback
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#607184]">
              Have a question, suggestion or found an issue? Get in touch with
              us.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => go("contact")}
                className="inline-flex w-full sm:w-auto min-w-[220px] items-center justify-center gap-2 rounded-xl bg-[#174f84] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5"
              >
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Workspace Photo */}
          <div className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc] shadow-sm">
            <img
              src="/images/about-contact.jpg"
              alt="Clean modern workspace desk with laptop showing Contact Us screen"
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
