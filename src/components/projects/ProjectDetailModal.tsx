"use client";

import { useEffect, useRef } from "react";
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const savedScrollY = window.scrollY;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    window.dispatchEvent(new CustomEvent("lenis:lock", { detail: true }));

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const getFocusable = () => {
      if (!dialogRef.current) return [];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current?.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current?.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      window.removeEventListener("keydown", onKeyDown);

      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
      window.dispatchEvent(new CustomEvent("lenis:lock", { detail: false }));

      if (window.scrollY !== savedScrollY) {
        window.scrollTo(0, savedScrollY);
      }
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const isDark = project.id === "stadiummind";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden overscroll-none bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden border ${
          isDark
            ? "border-paper/20 bg-ink text-paper"
            : "border-ink bg-paper text-ink editorial-shadow"
        }`}
      >
        {/* Top Bar (Pinned inside Modal) */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-current/15 px-5 py-4 sm:px-8 sm:py-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-signal">
              {project.index} {"//"} {project.category}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1 font-sans text-2xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              {project.name} — {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
              isDark
                ? "border-paper/25 text-paper hover:border-signal hover:text-signal"
                : "border-ink text-ink hover:bg-signal hover:text-paper"
            }`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Independently Scrollable Modal Content */}
        <div
          ref={scrollContainerRef}
          data-lenis-prevent
          tabIndex={0}
          style={{ WebkitOverflowScrolling: "touch" }}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 focus-visible:outline-none sm:p-8"
        >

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
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-signal px-5 py-2 font-mono text-xs font-medium uppercase text-paper transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-2 border px-5 py-2 font-mono text-xs font-medium uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                  isDark
                    ? "border-paper/30 bg-paper text-ink hover:border-signal hover:bg-signal hover:text-paper"
                    : "border-ink bg-ink text-paper hover:border-signal hover:bg-signal"
                }`}
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
