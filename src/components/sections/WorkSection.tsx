"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects, type ProjectChapter } from "@/content/projects";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { Magnetic } from "@/components/ui/Magnetic";
import { SahayIdVisual } from "@/components/projects/SahayIdVisual";
import { StadiumMindVisual } from "@/components/projects/StadiumMindVisual";
import { CarbonWiseVisual } from "@/components/projects/CarbonWiseVisual";

function ProjectActionLinks({
  project,
  dark = false,
}: {
  project: ProjectChapter;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <Magnetic>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="OPEN"
          className={`group inline-flex min-h-[44px] items-center gap-2 px-5 py-2 font-mono text-xs font-medium tracking-[0.08em] uppercase transition-colors active:scale-[0.98] ${
            dark
              ? "bg-paper text-ink hover:bg-signal hover:text-paper"
              : "bg-ink text-paper hover:bg-signal"
          }`}
        >
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub Repository</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </Magnetic>

      {project.liveUrl && (
        <Magnetic>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="EXPLORE"
            className={`inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase underline underline-offset-4 ${
              dark
                ? "text-pale-yellow hover:text-signal"
                : "text-ink hover:text-signal"
            }`}
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Magnetic>
      )}
    </div>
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
      const chapters = gsap.utils.toArray<HTMLElement>("[data-work-world]");
      chapters.forEach((chapter) => {
        gsap.from(chapter, {
          y: 22,
          opacity: 0.2,
          duration: 0.65,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: chapter,
            start: "top 84%",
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
      className="bg-paper text-ink"
    >
      {/* Section Intro Band */}
      <div className="mx-auto max-w-[var(--container-max)] px-5 pb-12 pt-20 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
              <SignalDot live size="sm" />
              <span>02 // THREE PROJECT WORLDS</span>
            </p>
            <h2
              id="work-heading"
              className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Built to{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                solve
              </span>{" "}
              real friction.
            </h2>
          </div>
          <p className="font-hand text-2xl text-signal">
            three systems, three distinct environments ↓
          </p>
        </div>
      </div>

      {/* WORLD 01 — SahayID (Warm Paper-Warm Medical Identity Environment) */}
      <article
        data-work-world
        aria-labelledby="project-sahayid"
        className="bg-paper-warm py-20 text-ink sm:py-24"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-5xl font-bold tracking-tighter text-signal sm:text-6xl">
                {sahayid.index}
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted">
                  {sahayid.category}
                </p>
                <h3
                  id="project-sahayid"
                  className="mt-1 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
                >
                  {sahayid.name} — {sahayid.title}
                </h3>
              </div>
            </div>
            <span className="font-hand text-2xl text-signal">
              routing token, not raw medical data
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-lg leading-relaxed text-ink">
                {sahayid.tagline}
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                    Problem
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {sahayid.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink">
                    Approach
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {sahayid.approach}
                  </p>
                </div>
              </div>
              <p className="font-mono text-[11px] text-ink/75">
                Stack: {sahayid.stack.join(" · ")}
              </p>
              <ProjectActionLinks project={sahayid} />
            </div>

            <div className="lg:col-span-7">
              <SahayIdVisual />
            </div>
          </div>
        </div>
      </article>

      {/* WORLD 02 — StadiumMind (Deep Ink Full-Bleed Operations World) */}
      <article
        data-work-world
        aria-labelledby="project-stadiummind"
        className="bg-ink py-20 text-paper sm:py-28"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-5xl font-bold tracking-tighter text-pale-yellow sm:text-6xl">
                  {stadiummind.index}
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-paper/60">
                  {stadiummind.category}
                </span>
              </div>
              <h3
                id="project-stadiummind"
                className="text-3xl font-bold tracking-[-0.03em] text-paper sm:text-5xl"
              >
                {stadiummind.name} —{" "}
                <span className="font-serif font-normal italic text-pale-yellow">
                  {stadiummind.title}
                </span>
              </h3>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-paper/80">
                {stadiummind.tagline}
              </p>
            </div>
          </div>

          <StadiumMindVisual />

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-paper/15 pt-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                Problem &amp; Approach
              </h4>
              <p className="text-sm leading-relaxed text-paper/80">
                {stadiummind.problem}
              </p>
              <p className="text-sm leading-relaxed text-paper/70">
                {stadiummind.approach}
              </p>
            </div>
            <div className="lg:col-span-4">
              <h4 className="mb-2 font-mono text-[11px] tracking-[0.14em] uppercase text-pale-yellow">
                Capabilities
              </h4>
              <ul className="space-y-1.5 text-sm text-paper/85">
                {stadiummind.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <SignalDot size="xs" className="mt-1.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              <div>
                <h4 className="mb-2 font-mono text-[11px] tracking-[0.14em] uppercase text-paper/60">
                  Stack &amp; Scope
                </h4>
                <p className="font-mono text-xs leading-relaxed text-paper/85">
                  {stadiummind.stack.join(" · ")}
                </p>
                {stadiummind.note && (
                  <p className="mt-3 font-mono text-[11px] text-pale-yellow/80">
                    {stadiummind.note}
                  </p>
                )}
              </div>
              <ProjectActionLinks project={stadiummind} dark />
            </div>
          </div>
        </div>
      </article>

      {/* WORLD 03 — CarbonWise AI (Soft Green Environmental Lab) */}
      <article
        data-work-world
        aria-labelledby="project-carbonwise"
        className="bg-soft-green/45 py-20 text-ink sm:py-28"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-5xl font-bold tracking-tighter text-ink sm:text-6xl">
                {carbonwise.index}
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink/70">
                  {carbonwise.category}
                </p>
                <h3
                  id="project-carbonwise"
                  className="mt-1 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
                >
                  {carbonwise.name} — {carbonwise.title}
                </h3>
              </div>
            </div>
            <span className="font-hand text-2xl text-ink">
              zero-dependency offline PWA
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <CarbonWiseVisual />
            </div>

            <div className="order-1 space-y-6 lg:order-2 lg:col-span-5">
              <p className="text-lg leading-relaxed text-ink">
                {carbonwise.tagline}
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                    Problem
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {carbonwise.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink">
                    Approach
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {carbonwise.approach}
                  </p>
                </div>
              </div>
              <p className="font-mono text-[11px] text-ink/80">
                Stack: {carbonwise.stack.join(" · ")}
              </p>
              <ProjectActionLinks project={carbonwise} />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
