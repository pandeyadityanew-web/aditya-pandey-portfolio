import { ShieldCheck, QrCode, KeyRound, Stethoscope, FileText } from "lucide-react";
import { SignalDot } from "@/components/ui/SignalDot";

const flowNodes = [
  {
    step: "01",
    title: "Patient Identity",
    detail: "Verified profile & role-bound record",
    icon: ShieldCheck,
    accent: false,
  },
  {
    step: "02",
    title: "Secure QR Scan",
    detail: "Opaque routing token only (no raw PHI)",
    icon: QrCode,
    accent: false,
  },
  {
    step: "03",
    title: "Authorization Gate",
    detail: "Admin-verified role or Break-Glass",
    icon: KeyRound,
    accent: true,
  },
  {
    step: "04",
    title: "Emergency / Doctor Access",
    detail: "Ephemeral token + immutable audit log",
    icon: Stethoscope,
    accent: false,
  },
];

export function SahayIdVisual() {
  return (
    <div className="rounded-lg border border-bone/15 bg-ink-elevated p-5 sm:p-7">
      {/* Header Telemetry */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-bone/85">
          <SignalDot live size="xs" />
          <span>ACCESS WORKFLOW // ROUTING SCHEMATIC</span>
        </div>
        <span className="rounded border border-bone/15 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
          ILLUSTRATIVE DIAGRAM
        </span>
      </div>

      {/* 4-Stage Pipeline */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {flowNodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.step}
              className={`relative rounded-md border p-4 transition-colors ${
                node.accent
                  ? "border-signal/60 bg-signal/10"
                  : "border-bone/12 bg-ink/70"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-fog">
                  STAGE {node.step}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    node.accent ? "text-signal" : "text-bone/70"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm font-semibold tracking-tight text-bone">
                {node.title}
              </p>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-fog">
                {node.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Token & Audit Footer Strip */}
      <div className="mt-5 grid grid-cols-1 gap-3 border-t border-bone/10 pt-4 sm:grid-cols-3">
        <div className="rounded border border-bone/10 bg-ink/50 px-3 py-2.5">
          <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
            QR PAYLOAD
          </p>
          <p className="mt-1 font-mono text-xs text-bone">
            Routing Token Only
          </p>
        </div>
        <div className="rounded border border-bone/10 bg-ink/50 px-3 py-2.5">
          <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
            BREAK-GLASS
          </p>
          <p className="mt-1 font-mono text-xs text-signal">
            Ephemeral + Audited
          </p>
        </div>
        <div className="flex items-center gap-2 rounded border border-dashed border-bone/15 bg-ink/30 px-3 py-2.5">
          <FileText className="h-3.5 w-3.5 shrink-0 text-fog" aria-hidden="true" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
              MEDICAL VAULT
            </p>
            <p className="font-mono text-[11px] text-bone/70">
              Planned (Not Implemented)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
