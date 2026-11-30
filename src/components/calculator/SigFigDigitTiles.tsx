import React from "react";
import { countSignificantFigures, isValidNumber, toSuperscript } from "../../utils/sigfig";

interface SigFigDigitTilesProps {
  value: string;
}

export function SigFigDigitTiles({ value }: SigFigDigitTilesProps) {
  if (!isValidNumber(value)) return null;

  const clean = value.trim();
  const [mantissaRaw, expText] = clean.toLowerCase().split("e");
  const hasDecimal = mantissaRaw.includes(".");
  const firstNonZero = mantissaRaw.search(/[1-9]/);
  const lastNonZero = mantissaRaw.search(/[1-9](?!.*[1-9])/);
  const dotIndex = mantissaRaw.indexOf(".");

  const chars = [...mantissaRaw];

  return (
    <div className="w-full">
      {/* Digit tiles container */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-2">
        {chars.map((char, index) => {
          if (char === ".") {
            return (
              <span
                key={`dot-${index}`}
                className="flex h-11 sm:h-13 items-center justify-center px-1 text-xl font-bold text-slate-400"
              >
                .
              </span>
            );
          }

          if (char === "-" || char === "+") {
            return (
              <span
                key={`sign-${index}`}
                className="flex h-11 sm:h-13 items-center justify-center px-1 text-lg font-bold text-slate-500"
              >
                {char}
              </span>
            );
          }

          let isSignificant = false;

          if (/\d/.test(char)) {
            if (firstNonZero === -1) {
              // Pure zeros, e.g. "0.00" or "0"
              isSignificant = hasDecimal ? index > dotIndex : true;
            } else if (index < firstNonZero) {
              // Leading zero
              isSignificant = false;
            } else if (index >= firstNonZero) {
              if (hasDecimal) {
                // All digits after first non-zero are significant when there's an explicit decimal
                isSignificant = true;
              } else {
                // Digits after last non-zero without decimal are trailing placeholders
                isSignificant = index <= lastNonZero;
              }
            }
          }

          return (
            <div
              key={`digit-${index}`}
              className={`flex h-11 w-9 sm:h-13 sm:w-11 items-center justify-center rounded-xl text-lg sm:text-xl font-bold shadow-2xs transition-all duration-200 ${
                isSignificant
                  ? "border border-[#b8dbfd] bg-[#dceeff] text-[#0f4c81]"
                  : "border border-slate-200/70 bg-[#eef4fa] text-[#627d98]"
              }`}
            >
              {char}
            </div>
          );
        })}

        {expText !== undefined && (
          <div className="flex h-11 sm:h-13 items-center justify-center rounded-xl border border-blue-100 bg-[#edf5fc] px-2.5 text-xs sm:text-sm font-semibold text-[#185891]">
            × 10{toSuperscript(parseInt(expText, 10) || 0)}
          </div>
        )}
      </div>

      {/* Legend below tiles */}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#185891]" />
          <span>Significant digits</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#cbd5e1]" />
          <span>Non-significant zeros</span>
        </span>
      </div>
    </div>
  );
}
