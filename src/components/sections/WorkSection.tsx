"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects, type ProjectChapter } from "@/content/projects";
import {
  EASE,
  getGsap,
  isFinePointer,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import BlurText from "@/components/ui/blur-text";
import { ProjectFloatingPreview } from "@/components/projects/ProjectFloatingPreview";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { SahayIdVisual } from "@/components/projects/SahayIdVisual";
import { StadiumMindVisual } from "@/components/projects/StadiumMindVisual";
import { CarbonWiseVisual } from "@/components/projects/CarbonWiseVisual";

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<ProjectChapter | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-work-bridge]", {
        y: 28,
        opacity: 0.2,
        duration: 0.75,
        ease: EASE.out,
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeProject = projects.find((p) => p.id === activeId) ?? null;

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== "mouse" ||
      !isFinePointer() ||
      prefersReducedMotion()
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * 12 });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-paper-warm pb-20 pt-8 text-ink sm:pb-28 sm:pt-12"
    >
      {/* Expressive Boundary Transition Crossing from About -> Work */}
      <div
        data-work-bridge
        aria-hidden="true"
        className="pointer-events-none -mt-12 mb-8 select-none overflow-hidden sm:-mt-16 sm:mb-12"
      >
        <p className="whitespace-nowrap font-sans text-[clamp(3.2rem,11vw,9rem)] font-bold leading-[0.85] tracking-[-0.05em] text-ink/[0.06]">
          SELECTED WORK — 03 SYSTEMS
        </p>
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Heading + Metadata */}
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
              <SignalDot live size="sm" />
              <span>03 // SELECTED WORK</span>
            </p>
            <h2
              id="work-heading"
              className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              <BlurText
                text="Systems built to explore."
                effect="blur"
                animateBy="words"
                direction="bottom"
                staggerFrom="start"
                trigger="view"
                delay={75}
                stepDuration={0.35}
                blur={8}
                distance={22}
                loop={false}
              />
            </h2>
          </div>

          <div className="max-w-sm space-y-1">
            <BlurText
              text="Hover or focus a row to preview; click any project to open the full interactive case study."
              effect="blur"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="view"
              delay={45}
              stepDuration={0.35}
              blur={8}
              distance={22}
              loop={false}
              className="text-sm leading-relaxed text-ink-soft"
            />
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
              03 INDEXED SYSTEMS · CONCEPTUAL PREVIEWS
            </p>
          </div>
        </div>

        {/* Interactive VSK-Style Project Index + Overlapping Floating Preview */}
        <div
          onMouseLeave={() => setActiveId(null)}
          onPointerMove={handleListPointerMove}
          className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Left/Full Vertical Project Index */}
          <div className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-8">
            {projects.map((project) => {
              const isActive = activeId === project.id;
              const isMobileExpanded = mobileExpandedId === project.id;

              return (
                <div key={project.id} className="py-6 sm:py-8">
                  <button
                    type="button"
                    data-cursor="EXPLORE ↗"
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth < 1024
                      ) {
                        setMobileExpandedId((prev) =>
                          prev === project.id ? null : project.id
                        );
                      } else {
                        setModalProject(project);
                      }
                    }}
                    className="group flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-signal"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                            isActive ? "text-signal" : "text-muted"
                          }`}
                        >
                          {project.index} {"//"} {project.category}
                        </span>
                      </div>

                      <h3
                        className={`font-sans text-3xl font-bold tracking-[-0.035em] transition-colors duration-200 sm:text-5xl ${
                          isActive
                            ? "text-signal"
                            : "text-ink group-hover:text-signal"
                        }`}
                      >
                        {project.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {project.stack.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="bg-paper px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase text-ink/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? "translate-x-0 border-signal bg-signal text-paper opacity-100"
                          : "border-ink/20 text-ink opacity-50 group-hover:border-signal group-hover:text-signal group-hover:opacity-100"
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </button>

                  {/* Direct External Project Links (Desktop & Keyboard Accessible) */}
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setActiveId(project.id)}
                        onFocus={() => setActiveId(project.id)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 border border-ink bg-ink px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-paper transition-colors hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-ink/25 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-ink transition-colors hover:border-signal hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Mobile/Tablet Tap-to-Expand Preview + Full Case Study Trigger */}
                  {isMobileExpanded && (
                    <div className="mt-6 space-y-5 border-t border-ink/10 pt-5 lg:hidden">
                      <p className="text-sm leading-relaxed text-ink-soft">
                        {project.tagline}
                      </p>

                      {project.id === "sahayid" && <SahayIdVisual />}
                      {project.id === "stadiummind" && (
                        <div className="bg-ink p-4 text-paper">
                          <StadiumMindVisual />
                        </div>
                      )}
                      {project.id === "carbonwise-ai" && <CarbonWiseVisual />}

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setModalProject(project)}
                          className="inline-flex min-h-[44px] items-center gap-2 bg-ink px-5 py-2 font-mono text-xs font-medium uppercase text-paper transition-colors hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                        >
                          <span>Open Full Case Study</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Overlapping Floating Artwork Preview (Desktop) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="lg:-ml-12">
              <ProjectFloatingPreview project={activeProject} tilt={tilt} />
            </div>
          </div>
        </div>
      </div>

      {/* Expressive Exit Bridge into Experience */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-14 select-none overflow-hidden sm:mt-20"
      >
        <p className="whitespace-nowrap text-right font-serif text-[clamp(2.5rem,8vw,6.5rem)] italic leading-[0.85] text-ink/[0.07]">
          04 // operational ledger →
        </p>
      </div>

      {/* Dedicated Full-Screen Case Study Overlay */}
      <ProjectDetailModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
