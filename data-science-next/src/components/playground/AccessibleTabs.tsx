"use client";

import { useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                               */
/* ------------------------------------------------------------------ */

interface Tab {
  id: string;
  label: string;
  panelId: string;
  content: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */

const TABS: Tab[] = [
  {
    id: "tab-overview",
    label: "Overview",
    panelId: "panel-overview",
    content:
      "This component demonstrates how accessible tabs are built using semantic HTML, ARIA roles, and keyboard navigation.",
  },
  {
    id: "tab-accessibility",
    label: "Accessibility",
    panelId: "panel-accessibility",
    content:
      'Each tab uses correct ARIA attributes including role="tab", role="tabpanel", aria-selected, and aria-controls.',
  },
  {
    id: "tab-keyboard",
    label: "Keyboard",
    panelId: "panel-keyboard",
    content:
      "Users can switch tabs using Left Arrow, Right Arrow, Home, and End keys according to the WAI-ARIA Authoring Practices.",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */

export default function AccessibleTabs() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        focusTab((activeIndex + 1) % TABS.length);
        break;
      case "ArrowLeft":
        e.preventDefault();
        focusTab((activeIndex - 1 + TABS.length) % TABS.length);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(TABS.length - 1);
        break;
    }
  };

  const activeTab = TABS[activeIndex];

  return (
    <div className="w-full max-w-2xl">
      {/* Tab list */}
      <div
        role="tablist"
        aria-label="Accessible tabs demo"
        className="flex gap-1 rounded-xl border border-slate-800 bg-slate-950/70 p-1.5"
      >
        {TABS.map((tab, index) => {
          const isSelected = activeIndex === index;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={tab.id}
              aria-selected={isSelected}
              aria-controls={tab.panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleKeyDown}
              className={[
                "relative flex-1 rounded-lg px-4 py-2 text-sm font-medium",
                "transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-cyan-500 focus-visible:ring-offset-2",
                "focus-visible:ring-offset-slate-950",
                isSelected
                  ? [
                      "bg-slate-800 text-white",
                      "shadow-[0_0_18px_-4px_rgba(6,182,212,0.45)]",
                      "border border-slate-700/80",
                    ].join(" ")
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent",
              ].join(" ")}
            >
              {/* Cyan top-line accent on active tab */}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab panels */}
      {TABS.map((tab, index) => {
        const isActive = activeIndex === index;
        return (
          <div
            key={tab.panelId}
            role="tabpanel"
            id={tab.panelId}
            aria-labelledby={tab.id}
            hidden={!isActive}
            tabIndex={0}
            className={[
              "mt-3 rounded-xl border border-slate-800/80",
              "bg-slate-900/60 px-5 py-5",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-cyan-500 focus-visible:ring-offset-2",
              "focus-visible:ring-offset-slate-950",
              "transition-all duration-200",
              isActive
                ? "shadow-[0_0_28px_-8px_rgba(6,182,212,0.2)]"
                : "",
            ].join(" ")}
          >
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {tab.content}
            </p>
          </div>
        );
      })}

      {/* Keyboard hint */}
      <p className="mt-3 text-xs text-slate-600">
        Use{" "}
        {["← →", "Home", "End"].map((key) => (
          <kbd
            key={key}
            className="mx-0.5 rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-slate-400"
          >
            {key}
          </kbd>
        ))}{" "}
        to navigate tabs.
      </p>
    </div>
  );
}
