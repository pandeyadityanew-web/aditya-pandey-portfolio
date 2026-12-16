"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects, type ProjectChapter } from "@/content/projects";
import { EASE, getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { Magnetic } from "@/components/ui/Magnetic";
import { SahayIdVisual } from "@/components/projects/SahayIdVisual";
import { StadiumMindVisual } from "@/components/projects/StadiumMindVisual";
import { CarbonWiseVisual } from "@/components/projects/CarbonWiseVisual";
import { ProjectDetailsDisclosure } from "@/components/projects/ProjectDetailsDisclosure";

function ProjectActions({
  project,
  dark = false,
}: {
  project: ProjectChapter;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Magnetic>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="VIEW ↗"
          className={`group inline-flex min-h-[42px] items-center gap-2 px-5 py-2 font-mono text-xs font-medium tracking-[0.08em] uppercase transition-colors active:scale-[0.98] ${
            dark
              ? "bg-paper text-ink hover:bg-signal hover:text-paper"
              : "bg-ink text-paper hover:bg-signal"
          }`}
        >
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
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
            data-cursor="EXPLORE ↗"
            className={`inline-flex min-h-[42px] items-center gap-1.5 font-mono text-xs uppercase underline underline-offset-4 ${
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
    if (prefersReducedMotion() || !sectionRef.current) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const visuals = gsap.utils.toArray<HTMLElement>("[data-project-visual]");
      visuals.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.97, y: 18 },
          {
            scale: 1,
            y: 0,
            duration: 0.7,
            ease: EASE.out,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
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
      {/* Compact Section Intro */}
      <div className="mx-auto max-w-[var(--container-max)] px-5 pb-10 pt-20 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
              <SignalDot live size="sm" />
              <span>03 // SELECTED WORK</span>
            </p>
            <h2
              id="work-heading"
              className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Three{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                systems,
              </span>{" "}
              three worlds.
            </h2>
          </div>
          <p className="font-hand text-2xl text-signal">
            visual-first case studies ↓
          </p>
        </div>
      </div>

      {/* PROJECT 01 — SahayID */}
      <article
        aria-labelledby="project-sahayid"
        className="relative bg-paper-warm py-16 text-ink sm:py-20"
      >
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-5 sm:px-8 lg:px-12">
          {/* 1–3: Number, Category, Title, One-Sentence Description */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-signal">
                {sahayid.index} {"//"} {sahayid.category}
              </p>
              <h3
                id="project-sahayid"
                className="mt-1 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl"
              >
                {sahayid.name}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-ink-soft lg:col-span-5">
              {sahayid.tagline}
            </p>
          </div>

          {/* 4: Large Primary Visual */}
          <div data-project-visual>
            <SahayIdVisual />
          </div>

          {/* 5–6: Short Metadata & GitHub Action */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-muted">
              {sahayid.stack.slice(0, 4).join(" · ")}
            </p>
            <ProjectActions project={sahayid} />
          </div>

          {/* 7: Expandable Technical Details */}
          <ProjectDetailsDisclosure project={sahayid} />
        </div>
      </article>

      {/* PROJECT 02 — StadiumMind (Overlapping Dark Transition) */}
      <article
        aria-labelledby="project-stadiummind"
        className="relative -mt-4 bg-ink py-16 text-paper sm:-mt-6 sm:py-24"
      >
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-pale-yellow">
                {stadiummind.index} {"//"} {stadiummind.category}
              </p>
              <h3
                id="project-stadiummind"
                className="mt-1 text-3xl font-bold tracking-[-0.03em] text-paper sm:text-5xl"
              >
                {stadiummind.name}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-paper/75 lg:col-span-5">
              {stadiummind.tagline}
            </p>
          </div>

          <div data-project-visual>
            <StadiumMindVisual />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-paper/65">
              {stadiummind.stack.slice(0, 5).join(" · ")}
            </p>
            <ProjectActions project={stadiummind} dark />
          </div>

          <ProjectDetailsDisclosure project={stadiummind} dark />
        </div>
      </article>

      {/* PROJECT 03 — CarbonWise AI (Overlapping Soft Green Transition) */}
      <article
        aria-labelledby="project-carbonwise"
        className="relative -mt-4 bg-soft-green/45 py-16 text-ink sm:-mt-6 sm:py-24"
      >
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink/70">
                {carbonwise.index} {"//"} {carbonwise.category}
              </p>
              <h3
                id="project-carbonwise"
                className="mt-1 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl"
              >
                {carbonwise.name}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-ink-soft lg:col-span-5">
              {carbonwise.tagline}
            </p>
          </div>

          <div data-project-visual>
            <CarbonWiseVisual />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-ink/75">
              {carbonwise.stack.slice(0, 4).join(" · ")}
            </p>
            <ProjectActions project={carbonwise} />
          </div>

          <ProjectDetailsDisclosure project={carbonwise} />
        </div>
      </article>
    </section>
  );
}
