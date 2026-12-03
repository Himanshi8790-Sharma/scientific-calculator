import React from "react";
import { BookOpen, FlaskConical, GraduationCap, Microscope } from "lucide-react";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    desc: "Understand science homework and classroom examples.",
  },
  {
    icon: BookOpen,
    title: "Teachers",
    desc: "Use examples as supplementary learning material.",
  },
  {
    icon: FlaskConical,
    title: "Science Learners",
    desc: "Practice precision and measurement concepts.",
  },
  {
    icon: Microscope,
    title: "Technical Users",
    desc: "Check calculations involving measured values.",
  },
];

export function AboutWhoWeHelpFold() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Who We Help
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#607184]">
            Our resources are designed for people who work with numbers,
            measurements and scientific calculations.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {audiences.map((item) => {
            const LucideIcon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-blue-100 text-[#185891]">
                  <LucideIcon size={18} />
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
