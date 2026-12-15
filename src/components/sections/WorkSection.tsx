"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects, type ProjectChapter } from "@/content/projects";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { SahayIdVisual } from "@/components/projects/SahayIdVisual";
import { StadiumMindVisual } from "@/components/projects/StadiumMindVisual";
import { CarbonWiseVisual } from "@/components/projects/CarbonWiseVisual";

function ProjectLinks({ project }: { project: ProjectChapter }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bone/25 bg-bone/5 px-5 py-2 font-mono text-xs tracking-[0.08em] uppercase text-bone transition-colors hover:border-signal hover:bg-signal hover:text-ink"
      >
        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>GitHub Repository</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bone px-5 py-2 font-mono text-xs font-medium tracking-[0.08em] uppercase text-ink transition-colors hover:bg-signal"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function StackPills({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded border border-bone/15 bg-ink-elevated px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-bone/85"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>("[data-work-chapter]");
      chapters.forEach((chapter) => {
        gsap.from(chapter, {
          y: 20,
          opacity: 0.2,
          duration: 0.65,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: chapter,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [sahayid, stadiummind, carbonwise] = projects;

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="bg-ink py-20 text-bone sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-4 border-b border-bone/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-fog">
              <SignalDot live size="sm" />
              <span>02 // SELECTED WORK</span>
            </div>
            <h2
              id="work-heading"
              className="font-sans text-3xl font-semibold tracking-[-0.03em] text-bone sm:text-5xl"
            >
              Three systems,{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                built from first principles.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-[0.06em] uppercase text-fog">
            Architectural case studies spanning healthcare identity, venue AI
            orchestration, and personal carbon analytics.
          </p>
        </div>

        {/* CHAPTER 01 — SahayID (Asymmetric Left Narrative + Right Routing Visual) */}
        <article
          data-work-chapter
          aria-labelledby="project-sahayid"
          className="border-b border-bone/15 pb-20 lg:pb-24"
        >
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl font-semibold tracking-tighter text-signal sm:text-5xl">
                {sahayid.index}
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-fog">
                  {sahayid.category}
                </p>
                <h3
                  id="project-sahayid"
                  className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-bone sm:text-4xl"
                >
                  {sahayid.name} — {sahayid.title}
                </h3>
              </div>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/70">
              {sahayid.status}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-lg leading-relaxed text-bone/90">
                {sahayid.tagline}
              </p>

              <div className="space-y-4 border-t border-bone/12 pt-5">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">
                    {sahayid.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/80">
                    Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone/75">
                    {sahayid.approach}
                  </p>
                </div>
              </div>

              <ProjectLinks project={sahayid} />
            </div>

            <div className="space-y-6 lg:col-span-7">
              <SahayIdVisual />

              <div className="grid grid-cols-1 gap-6 border-t border-bone/12 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-sm text-bone/85">
                    {sahayid.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <SignalDot size="xs" className="mt-1.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                    Technology Stack
                  </h4>
                  <StackPills stack={sahayid.stack} />
                  {sahayid.note && (
                    <p className="mt-4 font-mono text-[11px] leading-relaxed text-fog">
                      Note: {sahayid.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* CHAPTER 02 — StadiumMind (Full-Width Operations Console Centerpiece) */}
        <article
          data-work-chapter
          aria-labelledby="project-stadiummind"
          className="border-b border-bone/15 py-20 lg:py-24"
        >
          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-4xl font-semibold tracking-tighter text-signal sm:text-5xl">
                  {stadiummind.index}
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-fog">
                  {stadiummind.category}
                </span>
              </div>
              <h3
                id="project-stadiummind"
                className="text-2xl font-semibold tracking-[-0.025em] text-bone sm:text-4xl"
              >
                {stadiummind.name} — {stadiummind.title}
              </h3>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-bone/80">
                {stadiummind.tagline}
              </p>
            </div>
          </div>

          <StadiumMindVisual />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                  Problem
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-fog">
                  {stadiummind.problem}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/80">
                  Approach
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-bone/75">
                  {stadiummind.approach}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                Key Capabilities
              </h4>
              <ul className="space-y-2 text-sm text-bone/85">
                {stadiummind.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <SignalDot size="xs" className="mt-1.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:col-span-4">
              <div>
                <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                  Technology Stack
                </h4>
                <StackPills stack={stadiummind.stack} />
                {stadiummind.note && (
                  <p className="mt-4 font-mono text-[11px] leading-relaxed text-fog">
                    Scope: {stadiummind.note}
                  </p>
                )}
              </div>
              <ProjectLinks project={stadiummind} />
            </div>
          </div>
        </article>

        {/* CHAPTER 03 — CarbonWise AI (Visual-Left, Narrative-Right Editorial Split) */}
        <article
          data-work-chapter
          aria-labelledby="project-carbonwise"
          className="pt-20 lg:pt-24"
        >
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl font-semibold tracking-tighter text-signal sm:text-5xl">
                {carbonwise.index}
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-fog">
                  {carbonwise.category}
                </p>
                <h3
                  id="project-carbonwise"
                  className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-bone sm:text-4xl"
                >
                  {carbonwise.name} — {carbonwise.title}
                </h3>
              </div>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/70">
              {carbonwise.status}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <CarbonWiseVisual />
            </div>

            <div className="order-1 space-y-6 lg:order-2 lg:col-span-5">
              <p className="text-lg leading-relaxed text-bone/90">
                {carbonwise.tagline}
              </p>

              <div className="space-y-4 border-t border-bone/12 pt-5">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">
                    {carbonwise.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/80">
                    Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone/75">
                    {carbonwise.approach}
                  </p>
                </div>
              </div>

              <div className="border-t border-bone/12 pt-5">
                <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                  Verified Features
                </h4>
                <ul className="space-y-2 text-sm text-bone/85">
                  {carbonwise.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <SignalDot size="xs" className="mt-1.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                  Technology Stack
                </h4>
                <StackPills stack={carbonwise.stack} />
              </div>

              <ProjectLinks project={carbonwise} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
