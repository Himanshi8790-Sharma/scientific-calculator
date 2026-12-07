"use client";

import React, { useEffect, useRef } from "react";
import {
  BookOpen,
  Calculator,
  Eye,
  GraduationCap,
  Target,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const missionPillars = [
  {
    number: "01",
    icon: BookOpen,
    title: "Build Strong Foundations",
    desc: "Explain significant figure concepts with simple rules, clear explanations and easy examples to help users understand the fundamentals.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Deliver Accurate Results",
    desc: "Provide convenient numerical calculation tools that make working with significant figures easier and more accurate.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Make Learning Practical",
    desc: "Connect theory with real-life examples so learners can apply significant figure rules in practical calculations.",
  },
  {
    number: "04",
    icon: Eye,
    title: "Promote Better Understanding",
    desc: "Present calculations and results clearly and accurately so users understand how and why numerical precision matters.",
  },
];

export function AboutMissionFold() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.fromTo(
        ".mission-heading",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".mission-card",
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.13,
            ease: "power3.out",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7fafd] px-4 py-10 sm:px-6 sm:py-14 lg:py-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mission-heading mb-9 text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#185891] shadow-sm">
            <Target size={14} />
            Our Purpose
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[42px]">
            The Vision Behind
            <span className="text-[#2f75bd]"> SigFigLab</span>
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#607184] sm:text-base">
            Our mission at SigFigLab is to make understanding and using
            significant figures easy. We aim to reduce confusion around
            numerical precision by making helpful tools easily accessible
            and learning resources readily available.
            <br className="hidden sm:block" />
            We help people work with numbers more confidently, perform
            accurate calculations and develop a better understanding
            of important concepts.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {missionPillars.map((item) => {
            const LucideIcon = item.icon;

            return (
              <div
                key={item.number}
                className="mission-card group relative overflow-hidden rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-[0_4px_18px_rgba(16,46,80,0.035)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b9d5ed] hover:shadow-[0_16px_35px_rgba(16,46,80,0.09)] sm:p-6"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf5fc] text-[#185891] transition-all duration-300 group-hover:bg-[#185891] group-hover:text-white">
                    <LucideIcon size={22} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-wider text-[#c5d6e5]">
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-bold leading-snug text-[#0a2b4b]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#607184]">
                  {item.desc}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#2f75bd] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}