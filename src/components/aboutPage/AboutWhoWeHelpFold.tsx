import React from "react";
import {
  GraduationCap,
  BookOpen,
  FlaskConical,
  Microscope,
  ArrowDownRight,
  Target,
} from "lucide-react";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    subtitle: "Develop Your Basics",
    desc: "Strengthen your understanding of significant figures through simple learning materials, useful examples, and easy-to-follow explanations.",
  },
  {
    icon: BookOpen,
    title: "Educators",
    subtitle: "Guide & Educate",
    desc: "Find clear explanations and practical calculation tools to make teaching numerical accuracy easier and more effective.",
  },
  {
    icon: FlaskConical,
    title: "Science Enthusiasts",
    subtitle: "Discover Science",
    desc: "Explore the role of significant figures in scientific measurements, experiments, and accurate numerical results.",
  },
  {
    icon: Microscope,
    title: "Professionals",
    subtitle: "Work with Precision",
    desc: "Apply numerical precision concepts when handling measured values, technical data, and calculation-based tasks.",
  },
];

export function AboutWhoWeHelpFold() {
  return (
    <section className="overflow-hidden px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm">
            <Target size={14} />
            Who Can Benefit
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-5xl">
            Built for Every
            <span className="text-[#2f75bd]"> Learner.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base">
            Whether you're building basic knowledge or working with advanced
            calculations, SigFigLab offers helpful resources to make numerical
            precision easier to learn and apply.
          </p>
        </div>

        {/* Audience Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative px-5 py-7 transition-colors duration-300 hover:bg-white/70 sm:px-7 sm:py-8 lg:py-6 ${
                  index !== 0 ? "border-t border-[#dce5ed] sm:border-t-0" : ""
                } ${
                  index % 2 !== 0
                    ? "sm:border-l sm:border-[#dce5ed]"
                    : ""
                } ${
                  index % 2 === 0 && index !== 0
                    ? "lg:border-l-0"
                    : ""
                } ${
                  index !== 0 && index !== 2
                    ? "lg:border-l lg:border-[#dce5ed]"
                    : ""
                }`}
              >
                {/* Icon */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#edf5fc] text-[#185891] transition-all duration-300 group-hover:bg-[#185891] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <div className="h-px flex-1 bg-[#dce5ed] transition-colors duration-300 group-hover:bg-[#2f75bd]" />
                </div>

                {/* Content */}
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#2f75bd]">
                  {item.subtitle}
                </p>

                <h3 className="mt-3 text-xl font-bold text-[#0a2b4b] transition-colors duration-300 group-hover:text-[#185891] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#607184]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-10 border-t border-[#dce5ed] pt-8 text-center sm:mt-14">
          <p className="text-base font-bold text-[#0a2b4b] sm:text-lg">
            Different Needs. One Learning Destination.
          </p>

          <p className="mt-2 text-sm leading-6 text-[#607184]">
            Making significant figures easier to understand, calculate, and
            apply.
          </p>
        </div>
      </div>
    </section>
  );
}