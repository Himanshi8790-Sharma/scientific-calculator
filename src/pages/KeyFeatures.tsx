import React from "react";
import { Star } from "lucide-react";

type FeatureIllustrationType =
  | "precision"
  | "rounding"
  | "speed"
  | "breakdown"
  | "free"
  | "responsive";

interface FeatureItem {
  id: FeatureIllustrationType;
  title: string;
  description: string;
}

const features: FeatureItem[] = [
  {
    id: "precision",
    title: "Reliable Number Precision",
    description:
      "Become confident of getting consistent results and knows significant digits.",
  },
  {
    id: "rounding",
    title: "Effortless Rounding",
    description:
      "Round numbers to the desired level of significant figure accuracy.",
  },
  {
    id: "speed",
    title: "Results in Seconds",
    description:
      "Calculate numbers in an efficient manner and obtain the answers without any unnecessary steps.",
  },
  {
    id: "breakdown",
    title: "Clear Calculation Breakdown",
    description:
      "Follow easy-to-understand explanations to see how each result is determined.",
  },
  {
    id: "free",
    title: "Free and Ready to Use",
    description:
      "Use all the necessary calculator functions for free without registration or subscription.",
  },
  {
    id: "responsive",
    title: "Smooth Experience on Every Device",
    description:
      "Perform calculations easily, on desktops, tablets and phones with a responsive interface.",
  },
];

function FeatureIllustration({ type }: { type: FeatureIllustrationType }) {
  switch (type) {
    case "precision":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="60" cy="52" rx="44" ry="30" fill="#e6f1fc" />
          <circle cx="56" cy="50" r="28" fill="#1d6fd6" />
          <circle cx="56" cy="50" r="21" fill="#ffffff" />
          <circle cx="56" cy="50" r="14" fill="#257ce3" />
          <circle cx="56" cy="50" r="7" fill="#ffffff" />
          <circle cx="56" cy="50" r="3" fill="#0f4c9c" />
          {/* Dart */}
          <path d="M58 48 L84 22" stroke="#0f3e7d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M77 21 L86 15 L88 22 L80 26 Z" fill="#f59e0b" />
          <path d="M82 26 L91 27 L86 21 Z" fill="#fbbf24" />
          {/* Accent rays */}
          <path d="M18 38 L24 41 M16 48 L22 48 M20 58 L25 55" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "rounding":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="60" cy="52" rx="44" ry="30" fill="#e6f1fc" />
          <g transform="rotate(-8 54 48)">
            <rect x="34" y="20" width="42" height="54" rx="7" fill="#1e6bd0" stroke="#0f4186" strokeWidth="2" />
            <rect x="40" y="26" width="30" height="10" rx="2.5" fill="#d9ebff" />
            <rect x="41" y="42" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="51" y="42" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="61" y="42" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="41" y="51" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="51" y="51" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="61" y="51" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="41" y="60" width="7" height="6" rx="1.5" fill="#ffffff" />
            <rect x="51" y="60" width="7" height="6" rx="1.5" fill="#ffffff" />
          </g>
          {/* Golden check badge */}
          <circle cx="77" cy="57" r="15" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="77" cy="57" r="11" fill="#fbbf24" />
          <path d="M72 57.5 L75.5 61 L83 53" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 32 L28 36 M21 42 L26 42" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="62" cy="53" rx="44" ry="29" fill="#e6f1fc" />
          {/* Speed lines */}
          <path d="M20 42 H34 M16 50 H31 M22 58 H36 M26 66 H38" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          {/* Stopwatch */}
          <rect x="59" y="17" width="12" height="5" rx="2" fill="#0f3e7d" />
          <line x1="65" y1="22" x2="65" y2="26" stroke="#0f3e7d" strokeWidth="3.5" />
          <path d="M83 28 L87 24" stroke="#1e6bd0" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="65" cy="51" r="26" fill="#1e6bd0" stroke="#0f4186" strokeWidth="2" />
          <circle cx="65" cy="51" r="20" fill="#ffffff" />
          <line x1="65" y1="35" x2="65" y2="38" stroke="#174f84" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="64" x2="65" y2="67" stroke="#174f84" strokeWidth="2" strokeLinecap="round" />
          <line x1="49" y1="51" x2="52" y2="51" stroke="#174f84" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="51" x2="81" y2="51" stroke="#174f84" strokeWidth="2" strokeLinecap="round" />
          <path d="M65 51 L75 41" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="65" cy="51" r="3.2" fill="#0f3e7d" />
        </svg>
      );
    case "breakdown":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="60" cy="53" rx="44" ry="29" fill="#e6f1fc" />
          {/* Book outer cover */}
          <path d="M22 30 Q40 24 60 31 Q80 24 98 30 L94 70 Q76 64 60 70 Q44 64 26 70 Z" fill="#1d6fd6" stroke="#0f4186" strokeWidth="2" strokeLinejoin="round" />
          {/* Inner pages */}
          <path d="M27 28 Q43 22 59 29 L59 64 Q43 58 29 64 Z" fill="#ffffff" stroke="#bfd9f5" strokeWidth="1.5" />
          <path d="M93 28 Q77 22 61 29 L61 64 Q77 58 91 64 Z" fill="#f7fbff" stroke="#bfd9f5" strokeWidth="1.5" />
          {/* Text lines */}
          <path d="M35 37 Q44 34 53 37 M35 45 Q44 42 53 45 M35 53 Q44 50 53 53" stroke="#9ec5f0" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M67 37 Q76 34 85 37 M67 45 Q76 42 85 45 M67 53 Q76 50 85 53" stroke="#9ec5f0" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* Bookmark ribbon */}
          <path d="M77 24 H84 V44 L80.5 40.5 L77 44 Z" fill="#f59e0b" />
        </svg>
      );
    case "free":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="60" cy="52" rx="44" ry="30" fill="#e6f1fc" />
          <path
            d="M60 19 L84 28 V49 C84 64 73 74 60 79 C47 74 36 64 36 49 V28 L60 19 Z"
            fill="#1e6bd0"
            stroke="#0f4186"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M60 24 L79 31 V48 C79 60 70 68 60 73 C50 68 41 60 41 48 V31 L60 24 Z"
            fill="#3484ea"
          />
          <path
            d="M50 49 L57 56 L71 41"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M23 36 L29 40 M21 46 L27 46 M24 55 L29 52" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "responsive":
      return (
        <svg viewBox="0 0 120 96" className="h-24 w-28" aria-hidden="true">
          <ellipse cx="60" cy="54" rx="46" ry="28" fill="#e6f1fc" />
          {/* Monitor */}
          <rect x="20" y="25" width="54" height="36" rx="4" fill="#174f84" />
          <rect x="23" y="28" width="48" height="28" rx="2" fill="#e6f2ff" />
          <rect x="42" y="61" width="10" height="7" fill="#174f84" />
          <rect x="35" y="67" width="24" height="3.5" rx="1.5" fill="#0f3a63" />
          {/* Tablet */}
          <rect x="63" y="34" width="26" height="36" rx="4" fill="#1e6bd0" stroke="#ffffff" strokeWidth="1.8" />
          <rect x="66" y="38" width="20" height="27" rx="1.5" fill="#f0f7ff" />
          {/* Phone */}
          <rect x="83" y="43" width="16" height="29" rx="3.5" fill="#0f4186" stroke="#ffffff" strokeWidth="1.8" />
          <rect x="85.5" y="46.5" width="11" height="21" rx="1" fill="#ffffff" />
          {/* Sparkle ticks */}
          <path d="M97 30 L103 25 M100 36 L106 34" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function KeyFeatures() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f6fafe] via-white to-[#f6fafe] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      {/* Subtle decorative radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#2f75bd]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading matching document visual */}
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11">
          <div className="mb-4 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-10 bg-[#c9daea] sm:w-20" />
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0a2b4b] px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-xs">
              <Star className="h-3.5 w-3.5 fill-white text-white" />
              <span>Key Features</span>
            </span>
            <span className="h-px w-10 bg-[#c9daea] sm:w-20" />
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-[2.25rem] lg:leading-tight">
            Powerful Features for Easier{" "}
            <span className="text-[#2f75bd]">Significant Figure Calculations</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4f677f] sm:text-base">
            Explore helpful tools designed to make number precision, rounding, and
            calculations faster and simpler.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative flex flex-col items-center rounded-2xl border border-[#dce6f0] bg-white px-6 py-7 text-center shadow-[0_6px_24px_rgba(16,46,80,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b7d0ea] hover:shadow-[0_14px_32px_rgba(23,79,132,0.1)]"
            >
              <div className="mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <FeatureIllustration type={feature.id} />
              </div>

              <h3 className="text-[1.0625rem] font-bold tracking-tight text-[#0a2b4b] sm:text-lg">
                {feature.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#526a82]">
                {feature.description}
              </p>

              <div className="absolute right-8 bottom-0 left-8 h-[2.5px] scale-x-0 rounded-full bg-[#2f75bd] transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
