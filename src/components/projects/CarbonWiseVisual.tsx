"use client";

import { useState } from "react";
import { Leaf, SlidersHorizontal, Sparkles } from "lucide-react";

const BASE_CATEGORIES = [
  { label: "Transport", base: 38 },
  { label: "Home Utilities", base: 29 },
  { label: "Food & Diet", base: 21 },
  { label: "Lifestyle", base: 12 },
];

export function CarbonWiseVisual() {
  const [reductionPct, setReductionPct] = useState(20);

  const projectedFactor = (100 - reductionPct) / 100;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink">
          <Leaf className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
          <span>WHAT-IF EMISSIONS LAB</span>
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink/70">
          ILLUSTRATIVE SIMULATION
        </span>
      </div>

      {/* Interactive What-If Slider */}
      <div className="bg-paper p-5">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="carbon-whatif-slider"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] uppercase text-ink"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>Habit Shift Simulation</span>
          </label>
          <span className="bg-pale-yellow px-2.5 py-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
            -{reductionPct}% illustrative shift
          </span>
        </div>

        <input
          id="carbon-whatif-slider"
          type="range"
          min={0}
          max={50}
          step={5}
          value={reductionPct}
          onChange={(e) => setReductionPct(Number(e.target.value))}
          className="mt-4 w-full accent-signal cursor-pointer"
        />

        {/* Category Breakdown Bars */}
        <div className="mt-5 space-y-3">
          {BASE_CATEGORIES.map((cat) => {
            const projectedWidth = Math.max(6, Math.round(cat.base * projectedFactor));
            return (
              <div key={cat.label} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[11px] text-ink">
                  <span>{cat.label}</span>
                  <span className="text-muted">
                    {cat.base}% → {projectedWidth}% (illustrative)
                  </span>
                </div>
                <div className="relative h-2 w-full bg-ink/10">
                  <div
                    className="absolute inset-y-0 left-0 bg-ink/20"
                    style={{ width: `${cat.base}%` }}
                  />
                  <div
                    className="relative h-full bg-signal transition-all duration-200"
                    style={{ width: `${projectedWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rule-Based Smart Coach Note */}
      <div className="flex items-start gap-3 bg-pale-yellow/80 p-4">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-ink">
          <strong className="font-mono uppercase">Smart Coach (Rule-Based):</strong>{" "}
          {reductionPct >= 25
            ? "Prioritizing transit & utility shifts moves the illustrative baseline closer to the 2.0 t CO₂e/year sustainable target."
            : "Increase the habit-shift slider to preview how transport and electricity changes affect the illustrative category mix."}
        </p>
      </div>
    </div>
  );
}
