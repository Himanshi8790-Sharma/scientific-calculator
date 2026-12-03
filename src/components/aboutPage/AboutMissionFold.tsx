"use client";

import React, { useEffect, useRef } from "react";
import {
  BookOpen,
  Calculator,
  Eye,
  GraduationCap,
  ArrowUpRight,
  Target,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const missionPillars = [
  {
    number: "01",
    icon: BookOpen,
    title: "Make Learning Easier",
    desc: "Break down significant figure rules into simple explanations that are easy to follow and understand.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Simplify Calculations",
    desc: "Provide reliable calculation tools that make working with numerical precision easier and understand.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Support Students",
    desc: "Offer practical examples and learning resources to support students in their studies and practice.",
  },
  {
    number: "04",
    icon: Eye,
    title: "Encourage Clarity",
    desc: "Explain how results are determined so users can understand the rules behind every calculation.",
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
          ".mission-banner",
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.35"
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
      className="relative overflow-hidden bg-[#f7fafd] px-4 py-10 sm:px-6 "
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
            The Mission Behind
            <span className="text-[#2f75bd]"> SigFigLab</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#607184] sm:text-base">
            Our mission is to make significant figures easier to
                calculate and understand through accessible tools,
                straightforward explanations and useful educational content.
                We aim to help users approach every calculation with greater
                clarity and confidence.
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
                <h4 className="mt-6 text-lg font-bold leading-snug text-[#0a2b4b]">
                  {item.title}
                </h4>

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