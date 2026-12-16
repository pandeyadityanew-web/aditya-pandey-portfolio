"use client";

import { useEffect, useRef, useState } from "react";
import {
  EASE,
  TIMING,
  getGsap,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import {
  PixelBuilderSprite,
  type BuilderPose,
} from "@/components/ui/PixelBuilderSprite";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface JourneyStage {
  num: string;
  title: string;
  pose: Exclude<BuilderPose, "workstation" | "notebook">;
  handNote: string;
  detail: string;
  xPercent: number;
  yOffset: string;
}

const STAGES: JourneyStage[] = [
  {
    num: "01",
    title: "EXPLORE",
    pose: "exploring",
    handNote: "follow the weird question",
    detail:
      "Read papers, inspect real-world bottlenecks—from emergency medical handoffs to venue crowd flow—and map what is actually broken.",
    xPercent: 8,
    yOffset: "lg:translate-y-8",
  },
  {
    num: "02",
    title: "QUESTION",
    pose: "questioning",
    handNote: "challenge assumptions",
    detail:
      "Ask what happens when connectivity drops, data is sensitive, or users are under stress. Strip away assumptions before writing code.",
    xPercent: 29,
    yOffset: "lg:-translate-y-6",
  },
  {
    num: "03",
    title: "BUILD",
    pose: "building",
    handNote: "ship something real",
    detail:
      "Turn the idea into working software—clean APIs, role-based portals, agent workflows, or lightweight PWAs that run outside a slide deck.",
    xPercent: 50,
    yOffset: "lg:translate-y-6",
  },
  {
    num: "04",
    title: "TEST",
    pose: "testing",
    handNote: "break it on purpose",
    detail:
      "Probe edge cases, validate calculations, check mobile ergonomics, and verify what holds up when real people interact with it.",
    xPercent: 71,
    yOffset: "lg:-translate-y-5",
  },
  {
    num: "05",
    title: "IMPROVE",
    pose: "improving",
    handNote: "refine & repeat",
    detail:
      "Tighten the architecture, cut unnecessary complexity, and carry every lesson into the next iteration or project.",
    xPercent: 92,
    yOffset: "lg:translate-y-5",
  },
];

export function BuilderJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(2); // Default: 03 BUILD

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-journey-path]",
        { strokeDashoffset: 1200 },
        {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: EASE.out,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectStage = (idx: number) => {
    setActiveIdx(idx);
    if (!prefersReducedMotion() && readoutRef.current) {
      const { gsap } = getGsap();
      gsap.fromTo(
        readoutRef.current,
        { y: 10, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          duration: TIMING.ui,
          ease: EASE.smooth,
          clearProps: "transform,opacity",
        }
      );
    }
  };

  const activeStage = STAGES[activeIdx];

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28"
    >
      {/* Cropped oversized background index for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 bottom-2 select-none font-mono text-[10rem] font-bold leading-none tracking-tighter text-paper/[0.03] sm:text-[16rem]"
      >
        01→05
      </div>

      <div className="relative mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Top Unboxed Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-pale-yellow">
              <SignalDot live size="xs" />
              <ScrambleText text="A WORK IN PROGRESS" />
            </p>
            <EditorialReveal>
              <h2
                id="journey-heading"
                className="font-sans text-3xl font-bold tracking-[-0.035em] text-paper sm:text-5xl"
              >
                Five things I{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-pale-yellow">
                  keep
                </span>{" "}
                doing.
              </h2>
            </EditorialReveal>
          </div>
          <p className="font-hand text-2xl text-paper/75">
            select a waypoint along the path →
          </p>
        </div>

        {/* Winding SVG Path + Interactive Waypoints */}
        <div className="relative mt-14 lg:mt-20">
          {/* Desktop Winding S-Curve SVG behind waypoints */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 180"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none hidden h-44 w-full lg:block"
          >
            <path
              data-journey-path
              d="M 40 120 C 160 120, 190 30, 290 30 C 390 30, 410 135, 500 135 C 590 135, 620 35, 710 35 C 810 35, 840 115, 960 115"
              stroke="#F0E8C9"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 40 120 C 160 120, 190 30, 290 30 C 390 30, 410 135, 500 135 C 590 135, 620 35, 710 35 C 810 35, 840 115, 960 115"
              stroke="#FF4B1F"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeDasharray="1200"
              strokeDashoffset={1200 - ((activeIdx + 1) / STAGES.length) * 1200}
              className="transition-all duration-500 ease-out"
            />
          </svg>

          {/* Waypoint Nodes (Zero rectangular cards) */}
          <div className="relative flex flex-col gap-6 pl-6 lg:-mt-40 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:pl-0">
            {/* Mobile Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2 top-4 w-px border-l border-dashed border-pale-yellow/35 lg:hidden"
            />

            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectStage(idx)}
                  className={`group relative flex flex-col items-start text-left transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-signal lg:items-center lg:text-center ${stage.yOffset}`}
                >
                  {/* Node Marker on the Path */}
                  <span
                    className={`absolute -left-6 top-1.5 flex h-4 w-4 items-center justify-center rounded-full transition-all lg:static lg:mb-3 lg:h-6 lg:w-6 ${
                      isActive
                        ? "scale-125 bg-signal ring-4 ring-signal/25"
                        : "bg-paper/20 group-hover:bg-pale-yellow"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-paper" : "bg-ink"
                      }`}
                    />
                  </span>

                  <span
                    className={`font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                      isActive ? "text-signal" : "text-paper/50 group-hover:text-pale-yellow"
                    }`}
                  >
                    {stage.num}
                  </span>

                  <span
                    className={`mt-0.5 font-sans text-xl font-bold tracking-[-0.02em] transition-colors sm:text-2xl ${
                      isActive
                        ? "text-pale-yellow"
                        : "text-paper/75 group-hover:text-paper"
                    }`}
                  >
                    {stage.title}
                  </span>

                  <span className="font-hand text-lg text-paper/55 transition-colors group-hover:text-paper/85">
                    {stage.handNote}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Travelling Character Indicator Track (Desktop) */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-2 w-full bg-paper/10 lg:block"
        >
          <div
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal transition-all duration-500 ease-out"
            style={{ left: `${activeStage.xPercent}%` }}
          />
        </div>

        {/* Open Negative-Space Editorial Readout with Evolving Character */}
        <div
          ref={readoutRef}
          aria-live="polite"
          className="mt-10 grid grid-cols-1 gap-6 border-t border-paper/15 pt-8 lg:mt-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="flex items-center gap-5 lg:col-span-5">
            <PixelBuilderSprite
              pose={activeStage.pose}
              interactive={false}
              className="w-20 shrink-0 sm:w-24"
            />
            <div>
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-signal">
                STAGE {activeStage.num} {"//"} {activeStage.title}
              </span>
              <p className="mt-1 font-hand text-2xl text-pale-yellow">
                &ldquo;{activeStage.handNote}&rdquo;
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-lg leading-relaxed text-paper/90 sm:text-2xl sm:leading-[1.4]">
              {activeStage.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
