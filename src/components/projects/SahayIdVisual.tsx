"use client";

import { useState } from "react";
import { ShieldCheck, QrCode, KeyRound, Stethoscope } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

type SimMode = "qr" | "doctor" | "breakglass";

const MODES: Record<
  SimMode,
  {
    label: string;
    activeIdx: number;
    token: string;
    audit: string;
  }
> = {
  qr: {
    label: "QR Scan",
    activeIdx: 1,
    token: "sahay_rt_9f3a (routing token only)",
    audit: "No raw PHI in QR payload",
  },
  doctor: {
    label: "Doctor Access",
    activeIdx: 2,
    token: "Verified clinician session",
    audit: "Audit log entry recorded",
  },
  breakglass: {
    label: "Break-Glass",
    activeIdx: 3,
    token: "Ephemeral emergency token",
    audit: "Emergency access logged + flagged",
  },
};

const NODES = [
  { label: "Patient Identity", icon: ShieldCheck },
  { label: "Secure QR Scan", icon: QrCode },
  { label: "Authorization", icon: KeyRound },
  { label: "Emergency / Doctor", icon: Stethoscope },
];

export function SahayIdVisual() {
  const [mode, setMode] = useState<SimMode>("breakglass");
  const current = MODES[mode];

  return (
    <div
      data-cursor="EXPLORE ↗"
      className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
    >
      {/* Oversized Editorial Medical Identity Card */}
      <div className="relative bg-paper p-6 sm:p-8 editorial-shadow lg:col-span-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-signal">
              <SignalDot live size="xs" />
              <span>SAHAYID // ROUTING CARD</span>
            </span>
            <p className="mt-2 font-sans text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Emergency Identity Token
            </p>
            <p className="mt-1 font-hand text-xl text-ink/75">
              QR routes to authorization — never stores raw medical data
            </p>
          </div>

          {/* Stylized QR Matrix SVG */}
          <div className="shrink-0 bg-ink p-2.5 text-paper">
            <QrCode className="h-12 w-12 sm:h-14 sm:w-14" aria-hidden="true" />
          </div>
        </div>

        {/* Interactive Flow Triggers */}
        <div className="mt-7 flex flex-wrap gap-2">
          {(Object.keys(MODES) as SimMode[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={`min-h-[36px] px-3.5 py-1 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                mode === key
                  ? "bg-signal text-paper"
                  : "bg-paper-warm text-ink hover:bg-pale-yellow"
              }`}
            >
              {MODES[key].label}
            </button>
          ))}
        </div>

        {/* Live Token & Audit Strip */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4 font-mono text-xs"
        >
          <span className="text-ink">{current.token}</span>
          <span className="text-signal">{current.audit}</span>
        </div>
      </div>

      {/* Connected Authorization Nodes (Unboxed Editorial Flow) */}
      <div className="relative space-y-5 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:border-l before:border-dashed before:border-ink/30 lg:col-span-5">
        {NODES.map((node, idx) => {
          const Icon = node.icon;
          const reached = idx <= current.activeIdx;
          const active = idx === current.activeIdx;
          return (
            <div key={node.label} className="relative flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`absolute -left-6 h-3.5 w-3.5 rounded-full transition-colors ${
                  active
                    ? "bg-signal ring-4 ring-signal/25"
                    : reached
                    ? "bg-ink"
                    : "bg-ink/25"
                }`}
              />
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-signal" : "text-ink/70"
                }`}
                aria-hidden="true"
              />
              <span
                className={`font-mono text-xs tracking-[0.06em] uppercase ${
                  active ? "font-semibold text-signal" : "text-ink"
                }`}
              >
                0{idx + 1} — {node.label}
              </span>
            </div>
          );
        })}

        <p className="pt-2 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
          Medical Vault / document storage: Planned (not implemented)
        </p>
      </div>
    </div>
  );
}
