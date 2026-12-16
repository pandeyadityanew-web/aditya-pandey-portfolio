"use client";

import { useEffect } from "react";
import { ArrowUpRight, FolderGit2, X } from "lucide-react";
import type { ProjectChapter } from "@/content/projects";
import { SignalDot } from "@/components/ui/SignalDot";
import { SahayIdVisual } from "@/components/projects/SahayIdVisual";
import { StadiumMindVisual } from "@/components/projects/StadiumMindVisual";
import { CarbonWiseVisual } from "@/components/projects/CarbonWiseVisual";

interface ProjectDetailModalProps {
  project: ProjectChapter | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isDark = project.id === "stadiummind";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative my-6 w-full max-w-5xl border p-6 sm:p-10 ${
          isDark
            ? "border-paper/20 bg-ink text-paper"
            : "border-ink bg-paper text-ink editorial-shadow"
        }`}
      >
        {/* Top Bar */}
        <div className="mb-8 flex items-start justify-between gap-4 border-b border-current/15 pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-signal">
              {project.index} {"//"} {project.category}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1 font-sans text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            >
              {project.name} — {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border transition-colors ${
              isDark
                ? "border-paper/25 text-paper hover:border-signal hover:text-signal"
                : "border-ink text-ink hover:bg-signal hover:text-paper"
            }`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Project Visual */}
        <div className="mb-10">
          {project.id === "sahayid" && <SahayIdVisual />}
          {project.id === "stadiummind" && <StadiumMindVisual />}
          {project.id === "carbonwise-ai" && <CarbonWiseVisual />}
        </div>

        {/* Full Technical Breakdown */}
        <div className="grid grid-cols-1 gap-8 border-t border-current/15 pt-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                Problem
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed opacity-85">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Approach
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed opacity-85">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase">
              Key Features &amp; Architecture
            </h4>
            <ul className="space-y-2 text-sm opacity-90">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <SignalDot size="xs" className="mt-1.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-3">
            <div>
              <h4 className="mb-2 font-mono text-[11px] tracking-[0.14em] uppercase opacity-70">
                Technology Stack
              </h4>
              <p className="font-mono text-xs leading-relaxed">
                {project.stack.join(" · ")}
              </p>
              {project.note && (
                <p className="mt-3 font-mono text-[11px] leading-relaxed text-signal">
                  {project.note}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-2 px-5 py-2 font-mono text-xs font-medium uppercase transition-colors ${
                  isDark
                    ? "bg-paper text-ink hover:bg-signal hover:text-paper"
                    : "bg-ink text-paper hover:bg-signal"
                }`}
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase underline underline-offset-4"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
