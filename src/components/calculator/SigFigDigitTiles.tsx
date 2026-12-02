import React from "react";
import { isValidNumber, normalizeNumericInput, toSuperscript } from "../../utils/sigfig";

interface SigFigDigitTilesProps {
  value: string;
}

export function SigFigDigitTiles({ value }: SigFigDigitTilesProps) {
  if (!isValidNumber(value)) return null;

  const clean = normalizeNumericInput(value);
  const [mantissaRaw, expText] = clean.toLowerCase().split("e");
  const hasDecimal = mantissaRaw.includes(".");
  const firstNonZero = mantissaRaw.search(/[1-9]/);
  const lastNonZero = mantissaRaw.search(/[1-9](?!.*[1-9])/);
  const dotIndex = mantissaRaw.indexOf(".");

  const chars = [...mantissaRaw];

  return (
    <div className="w-full">
      {/* Digit tiles container */}
      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 py-1.5">
        {chars.map((char, index) => {
          if (char === ".") {
            return (
              <span
                key={`dot-${index}`}
                className="flex h-9 sm:h-10 items-center justify-center px-0.5 text-lg font-semibold text-slate-400"
              >
                .
              </span>
            );
          }

          if (char === "-" || char === "+") {
            return (
              <span
                key={`sign-${index}`}
                className="flex h-9 sm:h-10 items-center justify-center px-0.5 text-base font-semibold text-slate-500"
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
              className={`flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-lg text-sm sm:text-base font-semibold shadow-2xs transition-all duration-200 ${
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
          <div className="flex h-9 sm:h-10 items-center justify-center rounded-lg border border-blue-100 bg-[#edf5fc] px-2 text-xs font-medium text-[#185891]">
            × 10{toSuperscript(parseInt(expText, 10) || 0)}
          </div>
        )}
      </div>

      {/* Legend below tiles */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] font-normal text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#185891]" />
          <span>Significant digits</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
          <span>Non-significant zeros</span>
        </span>
      </div>
    </div>
  );
}
