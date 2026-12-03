import React from "react";
import { Users } from "lucide-react";

export function AboutWhoWeAreFold() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#edf5fc] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <Users size={13} />
            Who We Are
          </span>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left Image */}
          <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-[#f4f8fc] shadow-[0_12px_32px_rgba(16,46,80,0.08)]">
            <img
              src="/images/about-who-we-are.jpg"
              alt="Student studying numerical precision with calculator and notebooks"
              className="aspect-[4/3] lg:aspect-[5/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right Narrative */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
              A Learning-Focused Calculator Resource
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#607184]">
              <p>
                Sig Fig Calculator is an educational website focused on helping
                users work with significant figures and understand numerical
                precision.
              </p>
              <p>
                We bring together an easy-to-use calculator, clear
                explanations, practical examples and learning resources in one
                place.
              </p>
              <p>
                Our aim is to make common significant figure tasks easier to
                understand, whether someone is studying a science topic or
                checking a calculation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
