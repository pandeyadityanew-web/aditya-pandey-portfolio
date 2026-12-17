"use client";

import { QrCode, Bot, Leaf, ShieldCheck } from "lucide-react";
import type { ProjectChapter } from "@/content/projects";
import { SignalDot } from "@/components/ui/SignalDot";

interface ProjectFloatingPreviewProps {
  project: ProjectChapter | null;
  tilt: { x: number; y: number };
}

function PreviewArtwork({ projectId }: { projectId: string }) {
  if (projectId === "sahayid") {
    return (
      <div className="space-y-4 bg-paper p-5 text-ink">
        <div className="flex items-start justify-between gap-3 border-b border-ink/15 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-signal">
              <SignalDot live size="xs" />
              <span>SAHAYID // ROUTING CARD</span>
            </span>
            <p className="mt-1 font-sans text-lg font-bold tracking-tight">
              Emergency Identity Token
            </p>
          </div>
          <div className="bg-ink p-2 text-paper">
            <QrCode className="h-8 w-8" aria-hidden="true" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 font-mono text-[10px] uppercase">
          <div className="bg-paper-warm p-2.5">
            <ShieldCheck className="mb-1 h-3.5 w-3.5 text-ink" aria-hidden="true" />
            <span>Token-Only QR</span>
          </div>
          <div className="bg-signal/15 p-2.5 text-signal">
            <span className="block font-semibold">Break-Glass</span>
            <span className="text-[9px] text-ink/70">Ephemeral + Audit</span>
          </div>
        </div>
        <p className="font-hand text-base text-ink/75">
          Patient → QR Scan → Auth → Doctor / Emergency
        </p>
      </div>
    );
  }

  if (projectId === "stadiummind") {
    return (
      <div className="space-y-4 bg-ink p-5 text-paper">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-pale-yellow">
          <span className="inline-flex items-center gap-1.5">
            <SignalDot live size="xs" />
            <span>SIMULATED TELEMETRY</span>
          </span>
          <span>MULTI-AGENT</span>
        </div>

        <svg
          viewBox="0 0 260 120"
          fill="none"
          className="w-full text-paper"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="10"
            width="228"
            height="100"
            rx="42"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeDasharray="3 3"
          />
          <rect
            x="40"
            y="26"
            width="180"
            height="68"
            rx="26"
            stroke="currentColor"
            strokeOpacity="0.5"
          />
          <path
            d="M28 60H64C72 60 76 34 96 34H174"
            stroke="#F0E8C9"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          <path
            d="M232 60H196C188 60 184 86 164 86H132"
            stroke="#FF4B1F"
            strokeWidth="2"
          />
          <circle cx="28" cy="60" r="3.5" fill="#F0E8C9" />
          <circle cx="232" cy="60" r="3.5" fill="#FF4B1F" />
        </svg>

        <div className="flex items-center justify-between font-mono text-[10px] text-paper/75">
          <span className="inline-flex items-center gap-1">
            <Bot className="h-3 w-3 text-signal" aria-hidden="true" />
            Ingress · Routing · Dispatch
          </span>
          <span className="text-pale-yellow">Demo Scenario</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 bg-soft-green/45 p-5 text-ink">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
        <span className="inline-flex items-center gap-1.5 text-ink">
          <Leaf className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
          <span>CARBONWISE AI // PWA</span>
        </span>
        <span className="bg-pale-yellow px-1.5 py-0.5 text-[9px] font-semibold">
          ILLUSTRATIVE
        </span>
      </div>

      <div className="space-y-2 bg-paper p-3.5">
        {[
          { name: "Transport", w: "72%" },
          { name: "Utilities", w: "54%" },
          { name: "Food", w: "40%" },
          { name: "Lifestyle", w: "24%" },
        ].map((row) => (
          <div key={row.name} className="space-y-1">
            <div className="flex justify-between font-mono text-[9px] uppercase text-ink/75">
              <span>{row.name}</span>
              <span>What-If</span>
            </div>
            <div className="h-1.5 w-full bg-ink/10">
              <div className="h-full bg-signal" style={{ width: row.w }} />
            </div>
          </div>
        ))}
      </div>

      <p className="font-hand text-base text-ink/80">
        emissions breakdown + habit simulator
      </p>
    </div>
  );
}

export function ProjectFloatingPreview({
  project,
  tilt,
}: ProjectFloatingPreviewProps) {
  const rotation =
    project?.id === "sahayid"
      ? -2
      : project?.id === "stadiummind"
      ? 1.5
      : -1.2;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden lg:block transition-all duration-300 ease-out ${
        project ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
      style={{
        transform: project
          ? `translate3d(${tilt.x}px, ${tilt.y}px, 0) rotate(${rotation}deg)`
          : "translate3d(0, 12px, 0) scale(0.95)",
      }}
    >
      {project && (
        <div className="w-[340px] border border-ink bg-paper p-2 editorial-shadow xl:w-[390px]">
          <PreviewArtwork projectId={project.id} />
          <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[9px] tracking-[0.12em] uppercase text-muted">
            <span>{project.liveUrl ? "LIVE DEMO · GITHUB" : "CONCEPTUAL PREVIEW"}</span>
            <span className="text-signal">OPEN CASE STUDY ↗</span>
          </div>
        </div>
      )}
    </div>
  );
}
