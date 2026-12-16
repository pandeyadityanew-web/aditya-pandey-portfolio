"use client";

import { useState } from "react";
import { Leaf } from "lucide-react";

const CATEGORIES = [
  { label: "Transport", base: 38 },
  { label: "Home Utilities", base: 29 },
  { label: "Food & Diet", base: 21 },
  { label: "Lifestyle", base: 12 },
];

export function CarbonWiseVisual() {
  const [shift, setShift] = useState(20);
  const factor = (100 - shift) / 100;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Environmental Emissions Composition */}
      <div
        data-cursor="EXPLORE ↗"
        className="bg-paper p-6 sm:p-8 editorial-shadow lg:col-span-7"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink">
            <Leaf className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>CARBON FOOTPRINT COMPOSITION</span>
          </span>
          <span className="bg-pale-yellow px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">
            ILLUSTRATIVE SIMULATION
          </span>
        </div>

        <div className="space-y-3.5">
          {CATEGORIES.map((cat) => {
            const projected = Math.max(6, Math.round(cat.base * factor));
            return (
              <div key={cat.label} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-xs text-ink">
                  <span>{cat.label}</span>
                  <span className="text-muted">
                    {cat.base}% → {projected}%
                  </span>
                </div>
                <div className="relative h-2.5 w-full bg-ink/10">
                  <div
                    className="absolute inset-y-0 left-0 bg-ink/20"
                    style={{ width: `${cat.base}%` }}
                  />
                  <div
                    className="relative h-full bg-signal transition-all duration-200"
                    style={{ width: `${projected}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Interactive What-If Slider & Sustainability Note */}
      <div className="space-y-5 lg:col-span-5">
        <div data-cursor="DRAG" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="carbon-whatif-slider"
              className="font-mono text-xs font-semibold tracking-[0.08em] uppercase text-ink"
            >
              What-If Habit Shift
            </label>
            <span className="bg-ink px-2.5 py-0.5 font-mono text-xs font-semibold text-pale-yellow tabular-nums">
              -{shift}%
            </span>
          </div>

          <input
            id="carbon-whatif-slider"
            type="range"
            min={0}
            max={50}
            step={5}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-full cursor-pointer accent-signal"
          />
          <p className="font-hand text-xl text-ink/80">
            drag to simulate transport &amp; utility shifts →
          </p>
        </div>

        <p className="border-l-2 border-signal pl-4 text-sm leading-relaxed text-ink-soft">
          {shift >= 25
            ? "Rule-based Smart Coach: prioritizing transit & electricity reductions shifts the illustrative footprint toward the 2.0 t CO₂e/year climate target."
            : "Rule-based Smart Coach: drag the What-If slider to preview how everyday habit changes reshape the 4-category breakdown."}
        </p>
      </div>
    </div>
  );
}
