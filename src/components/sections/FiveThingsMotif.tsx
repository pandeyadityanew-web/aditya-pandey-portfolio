"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, HelpCircle, Hammer, FlaskConical, RefreshCw } from "lucide-react";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";

interface LoopStep {
  num: string;
  title: string;
  note: string;
  detail: string;
  accent: string;
  icon: typeof Compass;
}

const LOOP_STEPS: LoopStep[] = [
  {
    num: "01",
    title: "EXPLORE",
    note: "follow the weird question",
    detail:
      "Read papers, inspect real-world bottlenecks—from emergency medical handoffs to venue crowd flow—and map what is actually broken.",
    accent: "bg-pale-yellow text-ink",
    icon: Compass,
  },
  {
    num: "02",
    title: "QUESTION",
    note: "challenge the obvious fix",
    detail:
      "Ask what happens when connectivity drops, data is sensitive, or users are under stress. Strip away assumptions before writing code.",
    accent: "bg-soft-green text-ink",
    icon: HelpCircle,
  },
  {
    num: "03",
    title: "BUILD",
    note: "ship something tangible",
    detail:
      "Turn the idea into working software—clean APIs, role-based portals, agent workflows, or lightweight PWAs that run outside a slide deck.",
    accent: "bg-signal text-paper",
    icon: Hammer,
  },
  {
    num: "04",
    title: "TEST",
    note: "break it on purpose",
    detail:
      "Probe edge cases, validate calculations, check mobile ergonomics, and verify what holds up when real people interact with it.",
    accent: "bg-pale-yellow text-ink",
    icon: FlaskConical,
  },
  {
    num: "05",
    title: "IMPROVE",
    note: "refine & repeat",
    detail:
      "Tighten the architecture, cut unnecessary complexity, and carry every lesson into the next iteration or project.",
    accent: "bg-soft-green text-ink",
    icon: RefreshCw,
  },
];

export function FiveThingsMotif() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(2); // Default highlight: 03 — BUILD

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-loop-card]", {
        y: 16,
        opacity: 0.25,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeStep = LOOP_STEPS[activeIdx];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="five-things-heading"
      className="border-b border-ink/15 bg-ink py-16 text-paper sm:py-20"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-pale-yellow">
              <SignalDot live size="xs" />
              <span>RECURRING OPERATING LOOP</span>
            </div>
            <h2
              id="five-things-heading"
              className="font-sans text-2xl font-bold tracking-[-0.03em] text-paper sm:text-4xl"
            >
              FIVE THINGS I KEEP DOING
            </h2>
          </div>

          <p className="font-hand text-xl text-pale-yellow/90">
            click any step to inspect the loop →
          </p>
        </div>

        {/* 5-Step Connected Track */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LOOP_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={step.num}
                type="button"
                data-loop-card
                aria-pressed={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`group relative flex min-h-[128px] flex-col justify-between border p-4 text-left transition-all ${
                  isActive
                    ? "border-pale-yellow bg-ink-elevated -translate-y-0.5 editorial-shadow-signal"
                    : "border-paper/15 bg-ink hover:border-paper/45"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.1em] ${step.accent}`}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                      isActive ? "text-signal" : "text-paper/60"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4">
                  <p className="font-mono text-sm font-semibold tracking-[0.06em] text-paper">
                    {step.num} — {step.title}
                  </p>
                  <p className="mt-1 font-hand text-lg leading-none text-paper/70">
                    {step.note}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Inspector Bar */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-col justify-between gap-4 border border-paper/15 bg-ink-elevated p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="shrink-0 border border-signal bg-signal/15 px-2.5 py-1 font-mono text-xs font-semibold text-signal">
              {activeStep.num} {"//"} {activeStep.title}
            </span>
            <p className="text-sm leading-relaxed text-paper/85 sm:text-base">
              {activeStep.detail}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
            LOOP 01→05
          </span>
        </div>
      </div>
    </section>
  );
}
