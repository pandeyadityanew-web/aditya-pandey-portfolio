import { Leaf, SlidersHorizontal, Sparkles } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

const categories = [
  { label: "Transport", share: 38, color: "bg-signal" },
  { label: "Home Utilities", share: 29, color: "bg-bone" },
  { label: "Food & Diet", share: 21, color: "bg-bone/55" },
  { label: "Lifestyle", share: 12, color: "bg-fog" },
];

export function CarbonWiseVisual() {
  return (
    <div className="rounded-lg border border-bone/15 bg-ink-elevated p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-bone/85">
          <SignalDot size="xs" />
          <span>ENVIRONMENTAL ANALYTICS // PWA</span>
        </div>
        <span className="rounded border border-bone/15 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
          ILLUSTRATIVE MOCKUP
        </span>
      </div>

      {/* Score + Breakdown */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
        <div className="rounded-md border border-bone/12 bg-ink p-4 sm:col-span-5">
          <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
            ANNUAL FOOTPRINT MODEL
          </p>
          <p className="mt-3 font-sans text-3xl font-semibold tracking-tight text-bone">
            t CO₂e<span className="text-base font-normal text-fog"> / yr</span>
          </p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-fog">
            Benchmarked against regional (1.9 t), sustainable (2.0 t), and global (4.7 t) reference baselines.
          </p>
        </div>

        <div className="rounded-md border border-bone/12 bg-ink p-4 sm:col-span-7">
          <p className="mb-3 font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
            EMISSIONS BREAKDOWN (4 CATEGORIES)
          </p>
          <div className="space-y-2.5">
            {categories.map((cat) => (
              <div key={cat.label} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[11px] text-bone/85">
                  <span>{cat.label}</span>
                  <span className="text-fog">Illustrative</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-bone/10">
                  <div
                    className={`h-full rounded-full ${cat.color}`}
                    style={{ width: `${cat.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What-If Simulator & Smart Coach */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-bone/12 bg-ink p-4">
          <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-signal">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WHAT-IF SIMULATION</span>
          </div>
          <p className="text-xs leading-relaxed text-bone/80">
            Interactive habit sliders compare current vs. projected footprint, tree equivalents, and estimated utility/fuel savings.
          </p>
        </div>

        <div className="rounded-md border border-bone/12 bg-ink p-4">
          <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-bone/80">
            <Sparkles className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>SMART COACH &amp; HABITS</span>
          </div>
          <p className="text-xs leading-relaxed text-bone/80">
            Rule-based audit surfaces top emission drivers, 5 actionable tips, and a 30-day challenge.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase text-fog">
        <Leaf className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
        <span>Zero-dependency HTML5 / CSS3 / ES6 PWA · Offline Service Worker</span>
      </div>
    </div>
  );
}
