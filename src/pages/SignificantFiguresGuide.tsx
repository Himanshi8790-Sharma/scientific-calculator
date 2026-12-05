import React from "react";
import { Ban, Check } from "lucide-react";

const breakdowns = [
  {
    id: "leading",
    title: "Zeros before the first real digit",
    description: "Never counted. They only mark where the decimal sits.",
    digits: "0, 0, 0",
    accentColor: "#E5A12A",
    cardBg: "bg-[#fffaf0]",
    cardBorder: "border-[#f5dfa9]",
    badgeBg: "bg-[#fef3d6]",
    pillText: "text-[#b7791f]",
    kind: "ban" as const,
  },
  {
    id: "nonzero",
    title: "Digits 1 through 9",
    description: "Always counted.",
    digits: "8, 3",
    accentColor: "#2F75BD",
    cardBg: "bg-[#f3f8fe]",
    cardBorder: "border-[#cde0f5]",
    badgeBg: "bg-[#e3effc]",
    pillText: "text-[#174f84]",
    kind: "123" as const,
  },
  {
    id: "sandwiched",
    title: "Zero sandwiched between counted digits",
    description: "Always Counted.",
    digits: "0",
    accentColor: "#8B5CF6",
    cardBg: "bg-[#f8f5ff]",
    cardBorder: "border-[#dfd2fe]",
    badgeBg: "bg-[#efe7ff]",
    pillText: "text-[#6d28d9]",
    kind: "0" as const,
  },
  {
    id: "trailing",
    title: "Zero at the end of a decimal",
    description:
      "Counted, because they show the measurement was taken that precisely.",
    digits: "0",
    accentColor: "#16A34A",
    cardBg: "bg-[#f2fbf5]",
    cardBorder: "border-[#bfead0]",
    badgeBg: "bg-[#dff7e7]",
    pillText: "text-[#15803d]",
    kind: "check" as const,
  },
];

function RuleCircleBadge({
  kind,
  accentColor,
}: {
  kind: "ban" | "123" | "0" | "check";
  accentColor: string;
}) {
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold"
      style={{
        backgroundColor: `${accentColor}1A`,
        color: accentColor,
      }}
    >
      {kind === "ban" ? (
        <Ban className="h-5 w-5" />
      ) : kind === "check" ? (
        <Check className="h-5 w-5 stroke-[2.6]" />
      ) : (
        <span>{kind}</span>
      )}
    </div>
  );
}

const SignificantFiguresGuide: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7fafe] to-white px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <div className="mb-3 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 bg-[#c9daea] sm:w-16" />
            <span className="inline-block rounded-full border border-[#cce0f4] bg-[#edf5fc] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#185891]">
              Significant Figures Guide
            </span>
            <span className="h-px w-8 bg-[#c9daea] sm:w-16" />
          </div>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-3xl lg:text-[2.25rem]">
            Know Which{" "}
            <span className="text-[#2f75bd] underline decoration-[#60a5e8]/70 decoration-4 underline-offset-4">
              Digit Carries Weight
            </span>
          </h2>

          <p className="mt-3 text-sm text-[#4f677f] sm:text-base">
            A quick visual for how each kind of digit is treated.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="relative overflow-hidden rounded-3xl border border-[#dce7f1] bg-[#f4f8fd] p-5 shadow-[0_10px_36px_rgba(16,46,80,0.05)] sm:p-8 lg:p-10">
          {/* Decorative Soft Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-200/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl"
          />

          <div className="relative grid items-center gap-7 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            {/* Left: Visual Example Card (0.008030) */}
            <div className="relative mt-2 rounded-2xl border border-white bg-white px-4 pt-9 pb-6 shadow-[0_8px_30px_rgba(16,46,80,0.06)] sm:px-7 sm:pt-10 sm:pb-7">
              {/* Floating Example Pill on top border */}
              <span className="absolute -top-3.5 left-6 inline-flex items-center rounded-full bg-[#2f75bd] px-4 py-1 text-xs font-bold text-white shadow-sm">
                Example
              </span>

              {/* Exact aligned digit breakdown diagram */}
              <div className="w-full">
                <svg
                  viewBox="0 0 560 218"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Color-coded breakdown of 0.008030 showing 4 significant figures"
                >
                  {/* Number: 0.008030 centered cleanly with exact aligned dotted connectors */}
                  <g
                    fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                    fontSize="74"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    <text x="86" y="74" fill="#0a2b4b">0</text>
                    <text x="118" y="74" fill="#0a2b4b">.</text>
                    <text x="150" y="74" fill="#0a2b4b">0</text>
                    <text x="208" y="74" fill="#0a2b4b">0</text>
                    <text x="268" y="74" fill="#2F75BD">8</text>
                    <text x="328" y="74" fill="#8B5CF6">0</text>
                    <text x="388" y="74" fill="#2F75BD">3</text>
                    <text x="452" y="74" fill="#16A34A">0</text>
                  </g>

                  {/* Connector 1: Leading Zeros (straight down from 0.00 into Box 1) */}
                  <circle cx="136" cy="92" r="3.2" fill="#e5a12a" />
                  <line
                    x1="136"
                    y1="96"
                    x2="136"
                    y2="134"
                    stroke="#e5a12a"
                    strokeWidth="2.5"
                    strokeDasharray="3 4"
                    strokeLinecap="round"
                  />

                  {/* Connector 2: Digits 1 through 9 (straight down from 8 into Box 2) */}
                  <circle cx="268" cy="92" r="3.2" fill="#2f75bd" />
                  <line
                    x1="268"
                    y1="96"
                    x2="268"
                    y2="134"
                    stroke="#2f75bd"
                    strokeWidth="2.5"
                    strokeDasharray="3 4"
                    strokeLinecap="round"
                  />

                  {/* Connector 3: Middle Zero (straight down from middle 0 into Box 3) */}
                  <circle cx="328" cy="92" r="3.2" fill="#8b5cf6" />
                  <line
                    x1="328"
                    y1="96"
                    x2="328"
                    y2="134"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeDasharray="3 4"
                    strokeLinecap="round"
                  />

                  {/* Connector 4: Trailing Zero (straight down from final 0 into Box 4) */}
                  <circle cx="452" cy="92" r="3.2" fill="#16a34a" />
                  <line
                    x1="452"
                    y1="96"
                    x2="452"
                    y2="134"
                    stroke="#16a34a"
                    strokeWidth="2.5"
                    strokeDasharray="3 4"
                    strokeLinecap="round"
                  />

                  {/* Box 1: Leading Zeros */}
                  <g transform="translate(36, 134)">
                    <rect
                      width="126"
                      height="74"
                      rx="14"
                      fill="#fff7e6"
                      stroke="#f7dfa8"
                      strokeWidth="1.2"
                    />
                    <text
                      x="63"
                      y="25"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      Leading
                    </text>
                    <text
                      x="63"
                      y="41"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      Zeros
                    </text>
                    <text
                      x="63"
                      y="58"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                      fill="#64748b"
                    >
                      (Never counted)
                    </text>
                  </g>

                  {/* Box 2: Non-Zero Digits */}
                  <g transform="translate(172, 134)">
                    <rect
                      width="122"
                      height="74"
                      rx="14"
                      fill="#eef6ff"
                      stroke="#cde0f5"
                      strokeWidth="1.2"
                    />
                    <text
                      x="61"
                      y="25"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      Digits 1–9
                    </text>
                    <text
                      x="61"
                      y="41"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      (8 and 3)
                    </text>
                    <text
                      x="61"
                      y="58"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                      fill="#64748b"
                    >
                      (Always counted)
                    </text>
                  </g>

                  {/* Box 3: Middle Zero */}
                  <g transform="translate(304, 134)">
                    <rect
                      width="114"
                      height="74"
                      rx="14"
                      fill="#f5efff"
                      stroke="#dfd2fe"
                      strokeWidth="1.2"
                    />
                    <text
                      x="57"
                      y="32"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      Middle Zero
                    </text>
                    <text
                      x="57"
                      y="52"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                      fill="#64748b"
                    >
                      (Always Counted)
                    </text>
                  </g>

                  {/* Box 4: Trailing Zero */}
                  <g transform="translate(428, 134)">
                    <rect
                      width="112"
                      height="74"
                      rx="14"
                      fill="#ebfaf2"
                      stroke="#bfead0"
                      strokeWidth="1.2"
                    />
                    <text
                      x="56"
                      y="25"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      fill="#142c44"
                    >
                      Trailing Zero
                    </text>
                    <text
                      x="56"
                      y="43"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                      fill="#64748b"
                    >
                      (Counted after
                    </text>
                    <text
                      x="56"
                      y="56"
                      textAnchor="middle"
                      fontFamily="'Poppins', ui-sans-serif, system-ui, sans-serif"
                      fontSize="10"
                      fontWeight="500"
                      fill="#64748b"
                    >
                      decimal)
                    </text>
                  </g>
                </svg>
              </div>

              {/* Total Significant Figures Result Bar with decorative left accent ticks */}
              <div className="relative mt-4">
                <svg
                  viewBox="0 0 28 28"
                  className="pointer-events-none absolute -top-3 -left-3 hidden h-6 w-6 sm:block"
                  aria-hidden="true"
                >
                  <path
                    d="M6 16 L14 21 M9 7 L16 14 M17 4 L20 11"
                    stroke="#2f75bd"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="flex items-center justify-between gap-3 rounded-full bg-[#0a2b4b] px-5 py-3.5 text-white shadow-sm sm:px-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f75bd] text-white">
                      <Check className="h-5 w-5 stroke-[2.5]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-blue-200">
                        Significant Figures
                      </p>
                      <p className="text-sm font-bold text-white sm:text-base">
                        Total Count
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-l border-white/20 pl-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2f75bd] text-2xl font-extrabold text-white shadow-xs">
                      4
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Color-Coded Rule Cards */}
            <div className="space-y-3">
              {breakdowns.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border ${item.cardBorder} ${item.cardBg} p-4 shadow-2xs transition-all duration-300 hover:translate-x-1`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <RuleCircleBadge
                      kind={item.kind}
                      accentColor={item.accentColor}
                    />

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0a2b4b]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#526a82]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full ${item.badgeBg} ${item.pillText} px-3.5 py-1.5 font-mono text-xs font-bold`}
                  >
                    {item.digits}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Key Takeaway Strip */}
          <div className="relative mt-7 flex flex-col items-start gap-3 rounded-2xl border border-[#dce7f1] bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:gap-4 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff7e6]">
              <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
                <path
                  d="M18 5C13 5 9.5 8.8 9.5 13.5C9.5 16.5 11.2 18.8 13.2 20.6V23.5H22.8V20.6C24.8 18.8 26.5 16.5 26.5 13.5C26.5 8.8 23 5 18 5Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="1.6"
                />
                <rect x="14" y="24" width="8" height="3.2" rx="1.2" fill="#174f84" />
                <path
                  d="M18 1.5V3.5M7 9L9 10.5M29 9L27 10.5M5.5 15.5H8M28 15.5H30.5"
                  stroke="#f59e0b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="hidden h-7 w-0.5 bg-[#2f75bd] sm:block" />

            <p className="text-sm text-[#425a70]">
              <strong className="font-bold text-[#0a2b4b]">Key Takeaway:</strong>{" "}
              Zeros can be tricky — but now you know when they count!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignificantFiguresGuide;
