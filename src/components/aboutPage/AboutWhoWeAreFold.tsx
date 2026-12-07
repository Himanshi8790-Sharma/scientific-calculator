"use client";

import React, { useEffect, useRef } from "react";
import {
  Users,
  BookOpen,
  Target,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AboutWhoWeAreFold() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.fromTo(
        ".about-label",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".about-image",
          { opacity: 0, x: -35 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .fromTo(
          ".about-content > *",
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.5"
        );

      gsap.to(".about-image-inner", {
        y: -6,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-4 py-10 sm:px-6 "
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#edf5fc] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Label */}
        <div className="about-label mb-3 flex justify-center lg:justify-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dceaf7] bg-[#edf5fc] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#185891] sm:text-xs">
            {/* <Users size={15} /> */}
            ✧ Simplifying Numbers Through Better Learning
          </span>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">

          {/* Image Section */}
          <div className="about-image relative mx-auto w-full max-w-[520px] lg:mx-0">

            {/* Top Decorative Corner */}
            <div className="absolute -left-2 -top-2 h-16 w-16 rounded-tl-[24px] border-l-2 border-t-2 border-[#2f75bd] sm:-left-3 sm:-top-3 sm:h-24 sm:w-24" />

            <div className="about-image-inner relative overflow-hidden rounded-[22px] border border-[#dce5ed] bg-[#f4f8fc] shadow-[0_18px_45px_rgba(16,46,80,0.10)] sm:rounded-[28px]">

              <img
                src="/images/about-who-we-are.jpg"
                alt="Student studying numerical precision with calculator and notebooks"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-105 sm:aspect-[4/3] lg:aspect-[5/5]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2b4b]/75 via-[#0a2b4b]/5 to-transparent" />

              {/* Image Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-5 xl:p-7">
                <div className="flex items-center gap-3 text-white">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/20 backdrop-blur-md sm:h-12 sm:w-12">
                    <BookOpen size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold sm:text-base">
                      Learn with Clarity
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-white/80 sm:text-xs">
                      Understand every significant figure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Decorative Corner */}
            <div className="absolute -bottom-2 -right-2 h-16 w-16 rounded-br-[24px] border-b-2 border-r-2 border-[#2f75bd] sm:-bottom-3 sm:-right-3 sm:h-24 sm:w-24" />

            {/* Floating Badge */}
            <div className="absolute -right-1 top-4 flex max-w-[180px] items-center gap-2 rounded-xl border border-[#dce5ed] bg-white p-2.5 shadow-lg sm:-right-3 sm:top-6 sm:gap-3 sm:p-3 md:-right-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf5fc] text-[#185891] sm:h-10 sm:w-10">
                <Target size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-bold leading-4 text-[#0a2b4b] sm:text-xs">
                  Precision Matters
                </p>
                <p className="mt-0.5 text-[9px] text-[#607184] sm:text-[10px]">
                  Every digit counts
                </p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="about-content min-w-0">

            {/* Intro Label */}
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#2f75bd] sm:text-sm">
              <Sparkles size={16} className="shrink-0" />
              Making Numbers Easier to Understand
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-[28px] font-bold leading-[1.2] tracking-tight text-[#0a2b4b] sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px]">
              Focused Scientific Calculator Tool Used
              <span className="mt-1 block text-[#2f75bd]">
                 For Better Calculations
              </span>
            </h2>

            {/* Description */}
            <div className="mt-5 space-y-3 text-[13px] leading-7 text-[#607184] sm:mt-6 sm:space-y-4 sm:text-sm sm:leading-7 lg:text-[15px] lg:leading-8">
              <p>
                The aim of Sig Fig Calculator is to make working with significant figures easy, understandable and accessible for all. The aim is to give users the confidence they need in understanding the concepts of numerical accuracy and numerical precision.
              </p>

              <p>
               Look for an easy-to-use, easily explained calculator, real-life examples, and useful tips and tricks to learn—all in one place.
              </p>

              <p>
              Scientific concepts or standard calculations in everyday life are easier and more convenient to understand with us.
              </p>
            </div>

            {/* Bottom Highlight */}
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#dceaf7] bg-[#f4f8fc] p-4 sm:mt-8 sm:gap-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#185891] text-white sm:h-11 sm:w-11">
                <BookOpen size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#0a2b4b] sm:text-base">
                  Accuracy Meets Understanding
                </h3>

                <p className="mt-1 text-xs leading-6 text-[#607184] sm:text-sm sm:leading-7">
                 We feel that all numbers are stories. We do this because, for us, reliable calculations are important, and easy explanations and practical examples are equally important to help the user develop an understanding of significant figures and numerical precision.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}