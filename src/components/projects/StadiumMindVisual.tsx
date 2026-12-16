"use client";

import { useState } from "react";
import { Bot } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

type ScenarioKey = "ingress" | "stepfree" | "emergency";

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    activeAgent: string;
    summary: string;
  }
> = {
  ingress: {
    label: "Gate Ingress",
    activeAgent: "Ingress Agent",
    summary: "Gate A & Gate B crowd load balanced across concourse sectors (simulated).",
  },
  stepfree: {
    label: "Step-Free Route",
    activeAgent: "Routing Agent",
    summary: "Multilingual step-free fan guidance routed via ramp & lift corridors (simulated).",
  },
  emergency: {
    label: "Emergency Dispatch",
    activeAgent: "Dispatch Agent",
    summary: "MED-01 responder corridor cleared to Sector S2 with live operator alert (simulated).",
  },
};

export function StadiumMindVisual() {
  const [scenario, setScenario] = useState<ScenarioKey>("emergency");
  const current = SCENARIOS[scenario];

  return (
    <div data-cursor="EXPLORE ↗" className="space-y-5">
      {/* Compact Telemetry & Scenario Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-pale-yellow">
          <SignalDot live size="xs" />
          <span>SIMULATED TELEMETRY · DEMO SCENARIO</span>
        </span>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={scenario === key}
              onClick={() => setScenario(key)}
              className={`min-h-[36px] px-3.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                scenario === key
                  ? "bg-signal text-paper"
                  : "bg-ink-elevated text-paper/80 hover:text-pale-yellow"
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Large Stadium Schematic + Connected AI Agent Nodes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="bg-ink-elevated p-5 sm:p-7 lg:col-span-8">
          <svg
            viewBox="0 0 460 220"
            fill="none"
            className="w-full text-paper"
            role="img"
            aria-label="Interactive stadium schematic showing gate ingress, step-free routing, and emergency dispatch paths"
          >
            <rect
              x="24"
              y="18"
              width="412"
              height="184"
              rx="76"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <rect
              x="64"
              y="46"
              width="332"
              height="128"
              rx="48"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <rect
              x="128"
              y="76"
              width="204"
              height="68"
              rx="8"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />

            {/* Pixel Crowd Markers */}
            <g
              fill={scenario === "ingress" ? "#B8C6A5" : "#F7F5EF"}
              fillOpacity={scenario === "ingress" ? "0.95" : "0.35"}
            >
              <rect x="40" y="102" width="5" height="5" />
              <rect x="48" y="108" width="5" height="5" />
              <rect x="42" y="114" width="5" height="5" />
              <rect x="76" y="72" width="5" height="5" />
              <rect x="84" y="64" width="5" height="5" />
            </g>

            {/* Step-Free Route */}
            <path
              d="M48 110H102C112 110 116 58 148 58H290"
              stroke="#F0E8C9"
              strokeOpacity={scenario === "stepfree" ? 1 : 0.28}
              strokeWidth={scenario === "stepfree" ? 2.8 : 1.4}
              strokeDasharray="4 3"
            />

            {/* Emergency Dispatch Route */}
            <path
              d="M412 110H358C346 110 340 162 308 162H242"
              stroke="#FF4B1F"
              strokeOpacity={scenario === "emergency" ? 1 : 0.28}
              strokeWidth={scenario === "emergency" ? 3 : 1.4}
            />

            <circle cx="48" cy="110" r="5" fill="#F0E8C9" />
            <text x="36" y="132" fill="#88867D" fontSize="9" fontFamily="monospace">
              GATE A
            </text>

            <circle cx="412" cy="110" r="5" fill="#FF4B1F" />
            <text x="386" y="132" fill="#FF4B1F" fontSize="9" fontFamily="monospace">
              MED-01
            </text>
          </svg>

          <p aria-live="polite" className="mt-3 font-mono text-xs text-pale-yellow">
            {current.summary}
          </p>
        </div>

        {/* Unboxed AI Agent Connection List */}
        <div className="space-y-5 pl-4 border-l border-paper/15 lg:col-span-4">
          {[
            { name: "Ingress Agent", role: "Gate load & crowd balance" },
            { name: "Routing Agent", role: "Step-free & multilingual" },
            { name: "Dispatch Agent", role: "Emergency response routing" },
          ].map((agent) => {
            const active = current.activeAgent === agent.name;
            return (
              <div key={agent.name} className="space-y-1">
                <p
                  className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase ${
                    active ? "text-signal" : "text-paper/80"
                  }`}
                >
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{agent.name}</span>
                </p>
                <p className="font-mono text-[11px] text-paper/60">{agent.role}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
