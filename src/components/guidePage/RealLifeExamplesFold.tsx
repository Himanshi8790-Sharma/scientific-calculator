import React from "react";
import { FlaskConical } from "lucide-react";

function DensityDiagram() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#eaf3fc] via-[#f4f8fc] to-[#e4effa] p-4">
      <svg
        viewBox="0 0 420 220"
        className="h-full max-h-44 w-full"
        role="img"
        aria-label="Density displacement diagram showing 25.0 g mass and 3.2 cm cubed volume"
      >
        {/* Left: Digital Scale */}
        <rect x="24" y="138" width="124" height="54" rx="10" fill="#ffffff" stroke="#b9d2e7" strokeWidth="2.5" />
        <rect x="44" y="150" width="84" height="28" rx="6" fill="#edf5fc" stroke="#9fc3e3" strokeWidth="1.5" />
        <text x="86" y="169" textAnchor="middle" fill="#102e50" fontSize="15" fontWeight="700" fontFamily="monospace">
          25.0 g
        </text>
        <rect x="52" y="126" width="68" height="12" rx="4" fill="#d9ebff" stroke="#9fc3e3" strokeWidth="1.5" />
        <circle cx="86" cy="106" r="20" fill="#2f75bd" stroke="#174f84" strokeWidth="2" />

        {/* Arrow 1 */}
        <path d="M160 118 H194" stroke="#2f75bd" strokeWidth="3" strokeLinecap="round" />
        <path d="M188 111 L197 118 L188 125" fill="none" stroke="#2f75bd" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Middle: Displacement Beaker */}
        <path d="M214 68 V186 H286 V108 L306 118" fill="none" stroke="#174f84" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M286 68 V96" fill="none" stroke="#174f84" strokeWidth="3" strokeLinecap="round" />
        <rect x="216" y="106" width="68" height="78" fill="#cde5fb" opacity="0.85" />
        <circle cx="250" cy="162" r="18" fill="#2f75bd" stroke="#174f84" strokeWidth="2" />
        <line x1="250" y1="36" x2="250" y2="140" stroke="#607184" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Water stream into graduated cylinder */}
        <path d="M306 118 Q328 126 332 146" fill="none" stroke="#60a5e8" strokeWidth="3.5" strokeLinecap="round" />

        {/* Right: Graduated Cylinder */}
        <rect x="318" y="114" width="38" height="74" rx="4" fill="#ffffff" stroke="#174f84" strokeWidth="2.5" />
        <rect x="320" y="152" width="34" height="34" fill="#bae0fd" />
        <rect x="310" y="186" width="54" height="8" rx="3" fill="#174f84" />
        <line x1="318" y1="132" x2="328" y2="132" stroke="#607184" strokeWidth="1.5" />
        <line x1="318" y1="146" x2="328" y2="146" stroke="#607184" strokeWidth="1.5" />
        <line x1="318" y1="160" x2="328" y2="160" stroke="#607184" strokeWidth="1.5" />
        <line x1="318" y1="174" x2="328" y2="174" stroke="#607184" strokeWidth="1.5" />

        {/* Badge for displaced volume */}
        <rect x="304" y="68" width="88" height="28" rx="8" fill="#ffffff" stroke="#b9d2e7" strokeWidth="1.5" />
        <text x="348" y="86" textAnchor="middle" fill="#174f84" fontSize="13" fontWeight="700" fontFamily="monospace">
          3.2 cm³
        </text>
      </svg>
    </div>
  );
}

const realLifeCases = [
  {
    title: "Mass Measurement",
    caption: "0.0450 g = 3 significant figures.",
    image: "/images/mass-measurement.jpg",
    alt: "Digital analytical laboratory balance displaying mass measurement",
  },
  {
    title: "Volume Measurement",
    caption: "25.0 mL = 3 significant figures.",
    image: "/images/volume-measurement.jpg",
    alt: "Pouring clear liquid into a laboratory graduated cylinder",
  },
  {
    title: "Length Measurement",
    caption: "12.35 cm = 4 significant figures.",
    image: "/images/length-measurement.jpg",
    alt: "Physics student measuring a metal rod with a ruler in a laboratory",
  },
  {
    title: "Density Calculation",
    caption: "25.0 g ÷ 3.2 cm³ = 7.8 g/cm³.",
    image: null,
    alt: "Water displacement diagram for finding density",
  },
];

export function RealLifeExamplesFold() {
  return (
    <section className="bg-[#f8fbfe] px-4 py-12 sm:px-6 ">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
            <FlaskConical size={13} />
            Laboratory Applications
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2b4b]">
            Real-Life Science &amp; Chemistry Examples
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#607184]">
            Every laboratory instrument determines how many significant digits you can accurately report.
          </p>
        </div>

        {/* 2x2 Photo Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {realLifeCases.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#eaf3fc]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : (
                  <DensityDiagram />
                )}
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-semibold text-[#0a2b4b]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#185891]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
