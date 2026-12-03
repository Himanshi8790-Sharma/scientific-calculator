import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title?: string;
  description?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center">
      {badge && (
        <span className="inline-flex items-center rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#185891]">
          {badge}
        </span>
      )}

      {title && (
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0a2b4b] sm:text-3xl">
          {title}
        </h2>
      )}

      {description && (
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#607184] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}


{/* <SectionHeading
  badge="Decimal Precision"
  title="Addition & Subtraction Examples"
  description="Round the result to match the measurement with the fewest decimal places."
/> */}