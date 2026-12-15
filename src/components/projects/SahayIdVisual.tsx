"use client";

import { useState } from "react";
import { ShieldCheck, QrCode, KeyRound, Stethoscope, FileText } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

type SimMode = "qr" | "doctor" | "breakglass";

const MODES: Record<
  SimMode,
  {
    label: string;
    activeStage: number;
    tokenState: string;
    auditEntry: string;
  }
> = {
  qr: {
    label: "1. Scan QR Token",
    activeStage: 1,
    tokenState: "sahay_rt_9f3a... (routing token only — zero raw PHI)",
    auditEntry: "QR scanned → awaiting role verification",
  },
  doctor: {
    label: "2. Doctor Portal",
    activeStage: 2,
    tokenState: "Verified clinician session · scoped read access",
    auditEntry: "AUDIT: Dr. Portal access logged with timestamp",
  },
  breakglass: {
    label: "3. Emergency Break-Glass",
    activeStage: 3,
    tokenState: "Ephemeral emergency token (time-boxed)",
    auditEntry: "ALERT: Break-Glass access logged + admin flagged",
  },
};

const STAGES = [
  { title: "Patient Identity", detail: "Profile & consent rules", icon: ShieldCheck },
  { title: "Secure QR Scan", detail: "Opaque routing token", icon: QrCode },
  { title: "Authorization Gate", detail: "Admin-verified or Break-Glass", icon: KeyRound },
  { title: "Doctor / Emergency", detail: "Ephemeral token + audit log", icon: Stethoscope },
];

export function SahayIdVisual() {
  const [mode, setMode] = useState<SimMode>("breakglass");
  const current = MODES[mode];

  return (
    <div className="space-y-5">
      {/* Interactive Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
          INTERACTIVE ACCESS FLOW // CLICK TO TRACE
        </span>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODES) as SimMode[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={`min-h-[36px] border px-3 py-1 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                mode === key
                  ? "border-ink bg-signal text-paper"
                  : "border-ink/25 bg-paper text-ink hover:border-ink"
              }`}
            >
              {MODES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Medical Identity Card + 4-Stage Pipeline */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isReached = idx <= current.activeStage;
          const isCurrent = idx === current.activeStage;
          return (
            <div
              key={stage.title}
              className={`border p-4 transition-all ${
                isCurrent
                  ? "border-signal bg-signal/12 editorial-shadow-signal"
                  : isReached
                  ? "border-ink bg-paper"
                  : "border-ink/20 bg-paper/50 opacity-65"
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                  0{idx + 1}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    isCurrent ? "text-signal" : "text-ink/75"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm font-semibold text-ink">{stage.title}</p>
              <p className="mt-1 font-mono text-[11px] text-ink-soft">
                {stage.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Live Simulated Token & Audit Readout */}
      <div
        aria-live="polite"
        className="flex flex-col gap-3 border-l-4 border-signal bg-paper p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-1">
          <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-signal">
            <SignalDot live size="xs" />
            <span>ROUTING PAYLOAD</span>
          </p>
          <p className="font-mono text-xs text-ink">{current.tokenState}</p>
          <p className="font-mono text-[11px] text-muted">{current.auditEntry}</p>
        </div>

        <div className="flex items-center gap-2 border border-dashed border-ink/30 bg-paper-warm px-3 py-2">
          <FileText className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-ink/75">
            Medical Vault: Planned
          </span>
        </div>
      </div>
    </div>
  );
}
