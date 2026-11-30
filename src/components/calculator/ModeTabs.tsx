import React from "react";
import type { Mode } from "../../types";
import { Icon } from "../common/Icons";

interface ModeTabsProps {
  currentMode: Mode;
  onSelectMode: (mode: Mode) => void;
  compact?: boolean;
}

export function ModeTabs({ currentMode, onSelectMode, compact = false }: ModeTabsProps) {
  const modes: { key: Mode; label: string; icon: string }[] = [
    { key: "sigfig", label: "SigFig", icon: "spark" },
    { key: "count", label: "Count", icon: "hash" },
    { key: "round", label: "Round", icon: "round" },
    { key: "calculate", label: "Calculate", icon: "calculator" },
    { key: "scientific", label: "Scientific notation", icon: "atom" },
  ];

  return (
    <div className="w-full max-w-full overflow-x-auto scrollbar-none flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5">
      {modes.map((item) => {
        const isActive = currentMode === item.key;
        return (
          <button
            key={item.key}
            onClick={() => onSelectMode(item.key)}
            className={`flex items-center gap-2 transition-all duration-200 whitespace-nowrap shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium ${
              isActive
                ? "bg-[#e2f0fc] text-[#174f84] font-semibold shadow-2xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Icon
              name={item.icon}
              size={15}
              className={isActive ? "text-[#185891]" : "text-slate-400"}
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
