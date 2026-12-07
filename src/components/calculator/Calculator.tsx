import React, { useEffect, useMemo, useState } from "react";
import type { Mode } from "../../types";
import {
  analyzeRounding,
  analyzeScientificNotation,
  analyzeSignificantFigures,
  calculateWithSigFigs,
  countSignificantFigures,
  decimalPlaces,
  isValidNumber,
  type Operation,
  roundToSignificantFigures,
  toDecimalNotation,
  toENotation,
  toScientificNotation,
  toSuperscript,
} from "../../utils/sigfig";
import { Icon } from "../common/Icons";
import { ModeTabs } from "./ModeTabs";
import { DigitHighlighter } from "./DigitHighlighter";
import { SigFigDigitTiles } from "./SigFigDigitTiles";
import { StepList } from "./StepList";

interface CalculatorProps {
  compact?: boolean;
  initialMode?: Mode;
}

interface SubmittedCalculation {
  value: string;
  figures: number;
  secondValue: string;
  operation: Operation;
}

const initialValue = "0.004560";

export function Calculator({
  compact = false,
  initialMode = "sigfig",
}: CalculatorProps) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [value, setValue] = useState(initialValue);
  const [submittedData, setSubmittedData] =
    useState<SubmittedCalculation | null>(null);
  const [figures, setFigures] = useState(
    () => countSignificantFigures(initialValue) || 4,
  );
  const [figuresInput, setFiguresInput] = useState(() =>
    String(countSignificantFigures(initialValue) || 4),
  );
  const [secondValue, setSecondValue] = useState("2.1");
  const [operation, setOperation] = useState<Operation>("×");
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  const valid = isValidNumber(value);
  const secondValid = isValidNumber(secondValue);
  const canCalculate = mode === "calculate" ? valid && secondValid : valid;

  const activeValue = submittedData ? submittedData.value : value;
  const activeFigures = submittedData ? submittedData.figures : figures;
  const activeSecondValue = submittedData
    ? submittedData.secondValue
    : secondValue;
  const activeOperation = submittedData ? submittedData.operation : operation;

  // Auto-sync significant figures count to Round and Scientific tabs whenever value changes
  useEffect(() => {
    if (isValidNumber(value)) {
      const count = countSignificantFigures(value);
      if (count > 0) {
        setFigures(count);
        setFiguresInput(String(count));
      }
    }
  }, [value]);

  const calculation = useMemo(() => {
    if (!submittedData || mode !== "calculate") return null;
    return calculateWithSigFigs(
      activeValue,
      activeOperation,
      activeSecondValue,
    );
  }, [submittedData, mode, activeValue, activeOperation, activeSecondValue]);

  const sigAnalysis = useMemo(() => {
    if (!submittedData || (mode !== "sigfig" && mode !== "count")) return null;
    return analyzeSignificantFigures(activeValue);
  }, [submittedData, mode, activeValue]);

  const roundAnalysis = useMemo(() => {
    if (!submittedData || mode !== "round") return null;
    return analyzeRounding(activeValue, activeFigures);
  }, [submittedData, mode, activeValue, activeFigures]);

  const sciAnalysis = useMemo(() => {
    if (!submittedData || mode !== "scientific") return null;
    return analyzeScientificNotation(activeValue, activeFigures);
  }, [submittedData, mode, activeValue, activeFigures]);

  const result = useMemo(() => {
    if (!submittedData) return "";
    if (mode === "count" || mode === "sigfig") {
      return String(countSignificantFigures(activeValue));
    }
    if (mode === "round") {
      return roundToSignificantFigures(activeValue, activeFigures);
    }
    if (mode === "scientific") {
      return toScientificNotation(activeValue, activeFigures);
    }
    if (mode === "calculate") {
      return calculation?.value || "";
    }
    return "";
  }, [submittedData, mode, activeValue, activeFigures, calculation]);

  const showResult = submittedData !== null && result !== "";

  function handleValueChange(nextValue: string) {
    setValue(nextValue);
  }

  function handleSelectMode(newMode: Mode) {
    setMode(newMode);
    setSubmittedData(null);
  }

  function handleCalculate() {
    if (!canCalculate) {
      setTouched(true);
      return;
    }
    setIsCalculating(true);
    setSubmittedData({
      value,
      figures,
      secondValue,
      operation,
    });
    const timer = window.setTimeout(() => setIsCalculating(false), 160);
    return () => window.clearTimeout(timer);
  }

  function useExample(example: string) {
    handleValueChange(example);
    setTouched(true);
    setSubmittedData(null);
  }

  async function copy() {
    if (!result) return;
    try {
      await navigator.clipboard?.writeText(result);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback
    }
  }

  return (
    <div
      className={`calculator-shell overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/[0.05] transition-all duration-300 w-full ${
        compact ? "compact" : ""
      }`}
    >
      {/* Mode Tabs at Top of Calculator */}
      <div className="border-b border-slate-100 bg-white">
        <ModeTabs
          currentMode={mode}
          onSelectMode={handleSelectMode}
          compact={compact}
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_1.06fr] items-stretch">
        {/* Left Input Pane */}
        <div className="min-w-0 p-4 sm:p-5 lg:p-6 lg:border-r lg:border-slate-100 flex flex-col justify-between">
          <div>
            {/* Header: Squircle icon + title + subtitle */}
            <div className="flex items-start gap-3 mb-3.5 sm:mb-4">
              <div className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-[#185891] shadow-2xs">
                <Icon name="calculator" size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-[#0a2b4b] leading-tight">
                  {mode === "calculate"
                    ? "Significant Figures Calculator"
                    : mode === "sigfig"
                      ? "Significant Figures Calculator"
                      : mode === "count"
                        ? "Count Significant Figures"
                        : mode === "round"
                          ? "Round to Significant Figures"
                          : "Convert to Scientific Notation"}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 font-normal leading-snug">
                  {mode === "calculate"
                    ? "Perform operations and preserve correct significant figures and rounding."
                    : mode === "sigfig"
                      ? "Enter a number and calculate its significant figures with step-by-step explanation."
                      : mode === "count"
                        ? "Enter a number and calculate its significant figures breakdown."
                        : mode === "round"
                          ? "Enter a number and precision to round with full mathematical reasoning."
                          : "Enter a number and precision to convert to standard scientific notation."}
                </p>
              </div>
            </div>

            {/* Input Fields */}
            {mode === "calculate" ? (
              <>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">
                  Enter equation operands
                </label>
                <div className="grid grid-cols-[1fr_44px_1fr] sm:grid-cols-[1fr_52px_1fr] gap-1.5 sm:gap-2">
                  <input
                    aria-label="First value"
                    value={value}
                    onChange={(e) => {
                      handleValueChange(e.target.value);
                      setTouched(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCalculate();
                    }}
                    className={`number-input min-w-0 rounded-xl transition-all focus:ring-4 focus:ring-blue-100 font-medium ${
                      touched && !valid ? "invalid" : ""
                    }`}
                    placeholder="Value A"
                  />

                  <select
                    aria-label="Operation"
                    value={operation}
                    onChange={(e) => setOperation(e.target.value as Operation)}
                    className="number-input cursor-pointer rounded-xl px-2 text-center text-base font-semibold transition focus:ring-4 focus:ring-blue-100 bg-white"
                  >
                    {(["+", "-", "×", "÷"] as Operation[]).map((op) => (
                      <option key={op} value={op}>
                        {op}
                      </option>
                    ))}
                  </select>

                  <input
                    aria-label="Second value"
                    value={secondValue}
                    onChange={(e) => setSecondValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCalculate();
                    }}
                    className={`number-input min-w-0 rounded-xl transition-all focus:ring-4 focus:ring-blue-100 font-medium ${
                      !secondValid ? "invalid" : ""
                    }`}
                    placeholder="Value B"
                  />
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-slate-200/90 bg-white px-3 py-2 sm:px-3.5 sm:py-2.5 transition-all focus-within:border-blue-400 focus-within:ring-3 focus-within:ring-blue-100">
                <label className="block text-[11px] font-medium text-slate-400 mb-0.5">
                  Enter a number
                </label>
                <div className="flex items-center justify-between gap-2">
                  <input
                    aria-label="Number input"
                    value={value}
                    onChange={(e) => {
                      handleValueChange(e.target.value);
                      setTouched(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCalculate();
                    }}
                    className="w-full bg-transparent font-medium text-slate-900 text-base sm:text-lg outline-none border-0 p-0 focus:ring-0 placeholder:text-slate-300"
                    placeholder="0.004560"
                  />
                  {value && (
                    <button
                      type="button"
                      onClick={() => {
                        handleValueChange("");
                        setTouched(true);
                      }}
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition"
                      aria-label="Clear number"
                    >
                      <Icon name="close" size={11} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Validation Message */}
            {touched && !valid && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <Icon name="info" size={14} />
                <span>Enter a valid number, such as 12.30 or 4.5e-3.</span>
              </p>
            )}

            {/* Significant Figures Input (for Round and Scientific tabs) */}
            {mode !== "count" && mode !== "sigfig" && mode !== "calculate" && (
              <div className="mt-3 animate-[fadeInUp_.3s_ease-out_both]">
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="sig-figs-input"
                    className="block text-xs font-medium text-slate-600"
                  >
                    {mode === "round"
                      ? "Significant figures to round to"
                      : "Significant figures"}
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Integer ≥ 1
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 max-w-[140px]">
                    <input
                      id="sig-figs-input"
                      type="number"
                      min="1"
                      max="30"
                      value={figuresInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFiguresInput(val);
                        const parsed = parseInt(val, 10);
                        if (!isNaN(parsed) && parsed >= 1) {
                          setFigures(parsed);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCalculate();
                      }}
                      className="number-input w-full rounded-xl font-mono text-sm font-semibold transition-all focus:ring-4 focus:ring-blue-100"
                      placeholder="e.g. 3"
                      aria-label="Desired significant figures"
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#185891] bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100/80">
                    {figures} {figures === 1 ? "sig fig" : "sig figs"}
                  </span>
                </div>
              </div>
            )}

            {/* Presets Row */}
            <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-slate-500">
              <span className="font-medium text-slate-600">Try presets:</span>
              {["1200", "0.00340", "6.022e23"].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => useExample(ex)}
                  className="rounded-full border border-blue-100/70 bg-[#edf5fc] px-3 py-0.5 font-mono text-xs font-medium text-slate-700 transition duration-200 hover:border-blue-200 hover:bg-blue-100/70 hover:text-blue-800"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Action & Trust Points */}
          <div className="mt-5">
            {/* Calculate Result Button */}
            <button
              type="button"
              onClick={handleCalculate}
              disabled={!canCalculate}
              className="w-full justify-center rounded-xl bg-[#0a2b4b] py-2.5 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#102e50] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 flex items-center gap-2"
            >
              <Icon name="calculator" size={16} />
              <span>Calculate Result</span>
              <Icon name="arrow" size={14} />
            </button>

            {/* Trust points at bottom of left pane */}
            {/* <div className="mt-4 pt-3 border-t border-slate-100/90 flex flex-wrap items-center justify-between gap-y-1.5 gap-x-3 text-[11px] text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <Icon name="shield" size={14} className="text-[#185891]" />
                <span>No Sign-up Required</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="bolt" size={14} className="text-[#185891]" />
                <span>Step-by-Step Explanation</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="lock" size={14} className="text-[#185891]" />
                <span>100% Free & Private</span>
              </span>
            </div> */}
            {/* Trust points at bottom of left pane */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100/90 pt-3 text-[11px] font-medium text-slate-600">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Icon name="shield" size={14} className="text-[#185891]" />
                No Sign-up Required
              </span>

              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Icon name="bolt" size={14} className="text-[#185891]" />
                Step-by-Step Explanation
              </span>
            </div>
          </div>
        </div>

        {/* Right Result Pane */}
        <div className="min-w-0 p-4 sm:p-5 lg:p-6 bg-gradient-to-br from-[#f8fbff] via-[#f5f9fe] to-[#edf5fc] flex flex-col justify-between">
          <div>
            {/* Calculation Complete Top Banner (only after Calculate Result) */}
            {showResult && !isCalculating && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-emerald-100 bg-[#eaf8ee] px-3 py-1.5 sm:px-3.5 shadow-2xs">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-800">
                  <span className="text-emerald-600">
                    <Icon name="check-circle" size={16} />
                  </span>
                  <span>Calculation Complete!</span>
                </div>
                <button
                  type="button"
                  onClick={copy}
                  disabled={!showResult || !result}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-0.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-white hover:text-slate-900 disabled:opacity-40"
                  aria-label="Copy result"
                >
                  <Icon name={copied ? "check" : "copy"} size={12} />
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              </div>
            )}

            {/* Loading State */}
            {isCalculating ? (
              <div
                className="grid min-h-48 place-items-center"
                aria-live="polite"
              >
                <div className="text-center">
                  <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-100 border-t-[#2f75bd]" />
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Evaluating precision…
                  </p>
                </div>
              </div>
            ) : showResult ? (
              <>
                {/* 1. SIGFIG TAB */}
                {mode === "sigfig" ? (
                  <div className="space-y-2.5">
                    {/* Digit Analysis Card */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 sm:p-3.5 shadow-2xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h4 className="text-xs sm:text-sm font-semibold text-[#102e50]">
                          Digit Analysis
                        </h4>
                        <span className="rounded-full border border-emerald-200 bg-[#e2f9ea] px-2.5 py-0.5 text-[11px] font-medium text-[#15803d]">
                          {countSignificantFigures(activeValue)} Significant
                          Figures
                        </span>
                      </div>

                      {/* Digit Tiles */}
                      <SigFigDigitTiles value={activeValue} />
                    </div>

                    {/* 3 Metrics Cards 3 tab wala */}
                    {/* <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100/90 bg-[#f0f6fc] p-2 sm:p-2.5 text-center shadow-2xs min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 max-w-full">
                          <Icon name="table" size={12} className="text-[#2f75bd] shrink-0" />
                          <span className="truncate">Sig Figs</span>
                        </div>
                        <div className="mt-0.5 text-base sm:text-lg font-semibold text-[#102e50]">
                          {countSignificantFigures(activeValue)}
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100/90 bg-[#f0f6fc] p-2 sm:p-2.5 text-center shadow-2xs min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 max-w-full">
                          <Icon name="sliders" size={12} className="text-[#2f75bd] shrink-0" />
                          <span className="truncate">Decimal Places</span>
                        </div>
                        <div className="mt-0.5 text-base sm:text-lg font-semibold text-[#102e50]">
                          {decimalPlaces(activeValue)}
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100/90 bg-[#f0f6fc] p-2 sm:p-2.5 text-center shadow-2xs min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 max-w-full">
                          <Icon name="calculator" size={12} className="text-[#2f75bd] shrink-0" />
                          <span className="truncate">Rounded Result</span>
                        </div>
                        <div
                          className="mt-0.5 font-mono text-xs sm:text-sm font-medium text-[#102e50] truncate max-w-full"
                          title={toDecimalNotation(activeValue)}
                        >
                          {toDecimalNotation(activeValue)}
                        </div>
                      </div>
                    </div> */}

                    {/* Result Details Section (Decimal notation, Sig figs, Decimals, Scientific, E notation) */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 sm:p-3.5 shadow-2xs">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-xs sm:text-sm font-semibold text-[#102e50]">
                          Result Details
                        </h4>
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-[#185891]">
                          SigFig Summary
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100/90 bg-[#f8fbfe] px-3 py-1.5">
                          <span className="shrink-0 font-normal text-slate-600">
                            Decimal notation
                          </span>
                          <span className="min-w-0 break-all text-right font-mono font-medium text-[#102e50]">
                            {toDecimalNotation(activeValue)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-100/80 bg-[#edf5fc]/70 px-3 py-1.5">
                          <span className="shrink-0 font-normal text-slate-700">
                            Number of significant figures
                          </span>
                          <span className="font-mono font-semibold text-[#185891]">
                            {countSignificantFigures(activeValue)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100/90 bg-[#f8fbfe] px-3 py-1.5">
                          <span className="shrink-0 font-normal text-slate-600">
                            Number of decimals
                          </span>
                          <span className="font-mono font-medium text-[#102e50]">
                            {decimalPlaces(activeValue)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100/90 bg-[#f8fbfe] px-3 py-1.5">
                          <span className="shrink-0 font-normal text-slate-600">
                            Scientific notation
                          </span>
                          <span className="min-w-0 break-all text-right font-mono font-medium text-[#102e50]">
                            {toScientificNotation(activeValue)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100/90 bg-[#f8fbfe] px-3 py-1.5">
                          <span className="shrink-0 font-normal text-slate-600">
                            E notation
                          </span>
                          <span className="min-w-0 break-all text-right font-mono font-medium text-[#102e50]">
                            {toENotation(activeValue)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Explanation */}
                    <StepList
                      mode={mode}
                      figures={activeFigures}
                      value={activeValue}
                      secondValue={activeSecondValue}
                      operation={activeOperation}
                      calculation={calculation}
                      compact={compact}
                    />

                    {/* Final Answer Banner */}
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-[#c6f0d3] bg-[#eaf8ee] py-2 px-4 text-center text-xs sm:text-sm font-medium text-[#166534] shadow-2xs">
                      <Icon
                        name="check-circle"
                        size={15}
                        className="text-emerald-600 shrink-0"
                      />
                      <span>
                        Final Answer: {countSignificantFigures(activeValue)}{" "}
                        Significant Figures
                      </span>
                    </div>
                  </div>
                ) : (
                  /* 2. OTHER TABS: CLEAN BALANCED TYPOGRAPHY LIKE COUNT TAB */
                  <div className="space-y-2.5">
                    <div className="result-card rounded-xl border border-blue-100/80 bg-white p-3 sm:p-4 shadow-2xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs sm:text-sm font-medium text-slate-500 truncate">
                          {mode === "count"
                            ? "Total Significant Figures"
                            : mode === "round"
                              ? `Rounded to ${activeFigures} Significant Figures`
                              : mode === "calculate"
                                ? calculation?.precision
                                : "Scientific notation"}
                        </div>
                        <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#185891]">
                          {mode === "count"
                            ? "Count Analysis"
                            : mode === "round"
                              ? "Round Analysis"
                              : mode === "calculate"
                                ? "Calculation Result"
                                : "Scientific Analysis"}
                        </span>
                      </div>

                      <div className="mt-1 break-all text-xl sm:text-2xl font-semibold tracking-tight text-[#102e50]">
                        {result}
                      </div>

                      {mode === "count" && (
                        <DigitHighlighter value={activeValue} />
                      )}

                      {/* Count Mode Significant Digits */}
                      {mode === "count" &&
                        sigAnalysis &&
                        sigAnalysis.significantDigits.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                            <span className="font-medium text-slate-600">
                              Significant digits:
                            </span>
                            <span className="font-mono font-semibold text-[#185891] break-all">
                              {sigAnalysis.significantDigits.join(", ")}
                            </span>
                          </div>
                        )}

                      {/* Count Mode Anatomy Breakdown */}
                      {mode === "count" && sigAnalysis && (
                        <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-2 border-t border-slate-100 text-xs">
                          <div className="rounded-lg bg-[#f7fafc] p-1.5 text-center">
                            <div className="text-[10px] uppercase font-medium text-slate-400">
                              Non-Zero
                            </div>
                            <div className="font-semibold text-[#102e50]">
                              {sigAnalysis.nonZeroCount}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#f7fafc] p-1.5 text-center">
                            <div className="text-[10px] uppercase font-medium text-slate-400">
                              Captive
                            </div>
                            <div className="font-semibold text-[#102e50]">
                              {sigAnalysis.captiveZeros}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#f7fafc] p-1.5 text-center">
                            <div className="text-[10px] uppercase font-medium text-slate-400">
                              Trailing
                            </div>
                            <div className="font-semibold text-[#102e50]">
                              {sigAnalysis.trailingZeros}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#f7fafc] p-1.5 text-center">
                            <div className="text-[10px] uppercase font-medium text-slate-400">
                              Leading
                            </div>
                            <div className="font-semibold text-slate-500">
                              {sigAnalysis.leadingZeros}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Round Mode Detailed Breakdown */}
                      {mode === "round" && roundAnalysis && (
                        <div className="mt-3 space-y-2 pt-2.5 border-t border-slate-100">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Original Number
                              </div>
                              <div
                                className="font-mono font-semibold text-[#102e50] truncate"
                                title={activeValue}
                              >
                                {activeValue}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Original Sig Figs
                              </div>
                              <div className="font-semibold text-[#185891]">
                                {roundAnalysis.originalSigFigs}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Target Sig Figs
                              </div>
                              <div className="font-semibold text-[#185891]">
                                {activeFigures}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#edf5fc] border border-blue-100 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-[#185891]">
                                Rounded Result
                              </div>
                              <div
                                className="font-mono font-semibold text-[#0d559c] truncate"
                                title={result}
                              >
                                {result}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8fbfe] border border-slate-100/80 px-3 py-1 text-xs">
                            <span className="font-medium text-slate-600">
                              Scientific Notation
                            </span>
                            <span className="font-mono font-semibold text-[#102e50]">
                              {roundAnalysis.scientificNotation}
                            </span>
                          </div>

                          {/* Digits Used for Rounding */}
                          <div className="rounded-lg border border-slate-100 bg-[#f8fbfe] p-2">
                            <div className="text-[10px] font-medium uppercase text-slate-400 mb-1">
                              Digits Used for Rounding
                            </div>
                            <div className="flex flex-wrap items-center gap-1 font-mono text-sm font-medium">
                              {roundAnalysis.digitItems.map((item, idx) => {
                                if (item.type === "kept") {
                                  return (
                                    <span
                                      key={idx}
                                      title={item.label}
                                      className="rounded-md bg-[#d9ebff] px-1.5 py-0.5 font-semibold text-[#0d559c]"
                                    >
                                      {item.char}
                                    </span>
                                  );
                                }
                                if (item.type === "check") {
                                  return (
                                    <span
                                      key={idx}
                                      title={item.label}
                                      className="rounded-md bg-amber-100 border border-amber-300 px-1.5 py-0.5 font-semibold text-amber-900"
                                    >
                                      {item.char}
                                    </span>
                                  );
                                }
                                if (item.type === "symbol") {
                                  return (
                                    <span
                                      key={idx}
                                      className="px-0.5 font-semibold text-slate-500"
                                    >
                                      {item.char}
                                    </span>
                                  );
                                }
                                return (
                                  <span
                                    key={idx}
                                    title={item.label}
                                    className="px-0.5 text-slate-400"
                                  >
                                    {item.char}
                                  </span>
                                );
                              })}
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                              <span className="flex items-center gap-1">
                                <span className="inline-block h-2 w-2 rounded-xs bg-[#d9ebff] border border-blue-200" />
                                <span>
                                  Kept digits ({activeFigures} sig figs)
                                </span>
                              </span>
                              {roundAnalysis.checkDigit !== null && (
                                <span className="flex items-center gap-1">
                                  <span className="inline-block h-2 w-2 rounded-xs bg-amber-100 border border-amber-300" />
                                  <span>
                                    Decision digit:{" "}
                                    <strong className="text-amber-900 font-mono font-medium">
                                      {roundAnalysis.checkDigit}
                                    </strong>{" "}
                                    (
                                    {roundAnalysis.roundedUp
                                      ? "≥ 5 → Round Up"
                                      : "< 5 → Unchanged"}
                                    )
                                  </span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Scientific Mode Detailed Breakdown */}
                      {mode === "scientific" && sciAnalysis && (
                        <div className="mt-3 space-y-1.5 pt-2 border-t border-slate-100">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Original Number
                              </div>
                              <div
                                className="font-mono font-semibold text-[#102e50] truncate"
                                title={activeValue}
                              >
                                {activeValue}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Target Sig Figs
                              </div>
                              <div className="font-semibold text-[#185891]">
                                {activeFigures}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Coefficient
                              </div>
                              <div
                                className="font-mono font-semibold text-[#0d559c] truncate"
                                title={sciAnalysis.coefficient}
                              >
                                {sciAnalysis.coefficient}
                              </div>
                            </div>
                            <div className="rounded-lg bg-[#edf5fc] border border-blue-100 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-[#185891]">
                                Power of 10
                              </div>
                              <div
                                className="font-mono font-semibold text-[#0d559c] truncate"
                                title={`10${toSuperscript(sciAnalysis.exponent)}`}
                              >
                                10{toSuperscript(sciAnalysis.exponent)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8fbfe] border border-slate-100/80 px-3 py-1 text-xs">
                            <span className="font-medium text-slate-600">
                              E-Notation
                            </span>
                            <span className="font-mono font-semibold text-[#102e50]">
                              {sciAnalysis.eNotation}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Calculate Mode Detailed Breakdown */}
                      {mode === "calculate" && calculation && (
                        <div className="mt-3 space-y-1.5 pt-2 border-t border-slate-100">
                          <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8fbfe] border border-slate-100/80 px-3 py-1 text-xs">
                            <span className="font-medium text-slate-500">
                              Operation
                            </span>
                            <span className="font-mono font-semibold text-[#102e50]">
                              {activeValue} {activeOperation}{" "}
                              {activeSecondValue}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Value A
                              </div>
                              <div
                                className="font-mono font-semibold text-[#102e50] truncate"
                                title={activeValue}
                              >
                                {activeValue}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {activeOperation === "×" ||
                                activeOperation === "÷"
                                  ? `${countSignificantFigures(activeValue)} sig figs`
                                  : `${decimalPlaces(activeValue)} decimals`}
                              </div>
                            </div>

                            <div className="rounded-lg bg-[#f8fbfe] border border-slate-100/80 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-slate-400">
                                Value B
                              </div>
                              <div
                                className="font-mono font-semibold text-[#102e50] truncate"
                                title={activeSecondValue}
                              >
                                {activeSecondValue}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {activeOperation === "×" ||
                                activeOperation === "÷"
                                  ? `${countSignificantFigures(activeSecondValue)} sig figs`
                                  : `${decimalPlaces(activeSecondValue)} decimals`}
                              </div>
                            </div>

                            <div className="col-span-2 sm:col-span-1 rounded-lg bg-[#edf5fc] border border-blue-100 p-1.5 text-center min-w-0">
                              <div className="text-[10px] uppercase font-medium text-[#185891]">
                                Raw Exact
                              </div>
                              <div
                                className="font-mono font-semibold text-[#0d559c] truncate"
                                title={String(calculation.raw)}
                              >
                                {calculation.raw}
                              </div>
                              <div className="text-[10px] text-[#185891]">
                                Unrounded
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step-by-Step Solution */}
                    <StepList
                      mode={mode}
                      figures={activeFigures}
                      value={activeValue}
                      secondValue={activeSecondValue}
                      operation={activeOperation}
                      calculation={calculation}
                      compact={compact}
                    />

                    {/* Final Answer Banner */}
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-[#c6f0d3] bg-[#eaf8ee] py-2 px-4 text-center text-xs sm:text-sm font-semibold text-[#166534] shadow-2xs">
                      <Icon
                        name="check-circle"
                        size={15}
                        className="text-emerald-600"
                      />
                      <span>
                        Final Answer: {result}{" "}
                        {mode === "count"
                          ? `Significant Figure${result === "1" ? "" : "s"}`
                          : ""}
                      </span>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Empty / Initial State */
              <div className="grid min-h-48 place-items-center text-center p-4">
                <div className="max-w-xs animate-[fadeInUp_.3s_ease-out_both]">
                  <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-[#174f84]">
                    <Icon name="calculator" size={20} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Your Answer is Just a Click Away!
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {mode === "calculate"
                      ? 'Enter both numbers, choose an operation, and click "Calculate Result".'
                      : 'Type in a number and calculate to discover its interesting digits, step by step!'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
