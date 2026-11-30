import React, { useState } from "react";
import type { Mode } from "../../types";
import {
  type Operation,
  analyzeSignificantFigures,
  analyzeRounding,
  analyzeScientificNotation,
  countSignificantFigures,
  decimalPlaces,
  getSigFigSteps,
} from "../../utils/sigfig";
import { Icon } from "../common/Icons";

interface StepListProps {
  mode: Mode;
  figures: number;
  value: string;
  secondValue: string;
  operation: Operation;
  calculation: {
    raw: number;
    value: string;
    precision: string;
    explanation: string;
  } | null;
  compact?: boolean;
}

function StepItem({
  text,
  stepNumber,
  compact = false,
}: {
  text: string;
  stepNumber?: number;
  compact?: boolean;
}) {
  const colonIdx = text.indexOf(": ");
  const hasLabel = colonIdx > 0 && colonIdx < 35;

  return (
    <div
      className={`flex items-start ${
        compact ? "gap-2" : "gap-2.5"
      } leading-relaxed break-words min-w-0 text-xs sm:text-sm`}
    >
      {stepNumber ? (
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#185891] text-[11px] font-bold text-white shadow-2xs">
          {stepNumber}
        </span>
      ) : (
        <span className="mt-0.5 text-emerald-600 shrink-0">
          <Icon name="check" size={compact ? 12 : 14} />
        </span>
      )}
      <span className="min-w-0 flex-1 text-slate-700 font-normal">
        {hasLabel ? (
          <>
            <strong className="text-slate-800 font-medium">{text.slice(0, colonIdx)}: </strong>
            <span>{text.slice(colonIdx + 2)}</span>
          </>
        ) : (
          text
        )}
      </span>
    </div>
  );
}

export function StepList({
  mode,
  figures,
  value,
  secondValue,
  operation,
  calculation,
  compact = false,
}: StepListProps) {
  const [isOpen, setIsOpen] = useState(true);
  const sigAnalysis = (mode === "count" || mode === "sigfig") ? analyzeSignificantFigures(value) : null;
  const roundAnalysis = mode === "round" ? analyzeRounding(value, figures) : null;
  const sciAnalysis = mode === "scientific" ? analyzeScientificNotation(value, figures) : null;
  const sigFigSteps = mode === "sigfig" ? getSigFigSteps(value) : [];

  return (
    <div className="w-full min-w-0 rounded-2xl border border-blue-100/80 bg-[#f8fbfe] p-3.5 sm:p-4 transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-2 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 font-semibold text-slate-900 text-xs sm:text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-blue-100 text-[#185891]">
            <Icon name="lightbulb" size={13} />
          </span>
          <span>{mode === "sigfig" ? "Step-by-Step Explanation" : "How we got there"}</span>
        </div>
        <span className="text-slate-400 transition-transform duration-200">
          <Icon name={isOpen ? "chevron" : "down"} size={14} className={isOpen ? "-rotate-90" : ""} />
        </span>
      </button>

      {isOpen && (
        <div
          className={`mt-3 text-slate-600 ${
            compact
              ? "space-y-2 text-[11px] max-h-[160px]"
              : "space-y-2.5 text-xs sm:text-sm max-h-[240px]"
          } overflow-y-auto pr-1 scrollbar-thin`}
        >
          {/* SigFig Tab: Numbered clear natural steps */}
          {mode === "sigfig" && (
            <>
              {sigFigSteps.map((step, idx) => (
                <StepItem
                  key={idx}
                  text={step}
                  stepNumber={idx + 1}
                  compact={compact}
                />
              ))}
            </>
          )}

          {/* Count Tab: Detailed breakdown steps */}
          {mode === "count" && sigAnalysis && (
            <>
              {sigAnalysis.steps.map((step, idx) => (
                <StepItem key={idx} text={step} compact={compact} />
              ))}
            </>
          )}

          {mode === "round" && roundAnalysis && (
            <>
              {roundAnalysis.steps.map((step, idx) => (
                <StepItem key={idx} text={step} compact={compact} />
              ))}
            </>
          )}

          {mode === "round" && !roundAnalysis && (
            <>
              <StepItem text={`Locate the ${figures}th significant digit from the first non-zero digit.`} compact={compact} />
              <StepItem text="Check the next digit: 5 or higher rounds up; otherwise it stays unchanged." compact={compact} />
              {!compact && <StepItem text={`Write the result while preserving exactly ${figures} significant figures.`} compact={compact} />}
            </>
          )}

          {/* Scientific Notation Tab */}
          {mode === "scientific" && sciAnalysis && (
            <>
              {sciAnalysis.steps.map((step, idx) => (
                <StepItem key={idx} text={step} compact={compact} />
              ))}
            </>
          )}

          {mode === "scientific" && !sciAnalysis && (
            <>
              <StepItem text="Position the decimal point immediately after the first non-zero digit." compact={compact} />
              <StepItem text="Count the number of places shifted to determine the exponent of 10." compact={compact} />
              {!compact && <StepItem text={`Preserve ${figures} significant figures in the coefficient mantissa.`} compact={compact} />}
            </>
          )}

          {mode === "calculate" && calculation && (
            <>
              <StepItem
                text={
                  operation === "×" || operation === "÷"
                    ? `Identify precision: '${value}' has ${countSignificantFigures(value)} sig figs; '${secondValue}' has ${countSignificantFigures(secondValue)} sig figs.`
                    : `Identify precision: '${value}' has ${decimalPlaces(value)} decimal place${decimalPlaces(value) === 1 ? "" : "s"}; '${secondValue}' has ${decimalPlaces(secondValue)} decimal place${decimalPlaces(secondValue) === 1 ? "" : "s"}.`
                }
                compact={compact}
              />
              <StepItem text={calculation.explanation} compact={compact} />
              <StepItem text={`Raw arithmetic: ${value} ${operation} ${secondValue} = ${calculation.raw}`} compact={compact} />
              <StepItem text={`Final rounded result: ${calculation.value} (${calculation.precision})`} compact={compact} />
            </>
          )}
        </div>
      )}
    </div>
  );
}
