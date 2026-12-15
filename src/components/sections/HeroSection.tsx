"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import {
  SketchArrow,
  SketchSchematic,
} from "@/components/ui/SketchAnnotation";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-1rem)] flex-col justify-between overflow-hidden bg-ink pt-[var(--nav-height)] text-bone"
    >
      {/* Subtle grain + architectural console hairlines */}
      <div
        aria-hidden="true"
        className="control-grain pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[var(--nav-height)] h-px bg-bone/10"
      />

      <div className="relative mx-auto flex w-full max-w-[var(--container-max)] flex-1 flex-col justify-between px-5 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-12 lg:px-12 lg:pt-14">
        {/* Top Telemetry Strip */}
        <div
          data-hero-reveal
          className="flex flex-col gap-3 border-b border-bone/12 pb-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-bone/80">
            <SignalDot live size="sm" />
            <span>{siteConfig.statusLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] tracking-[0.12em] uppercase text-fog">
            <span>{siteConfig.roleLine}</span>
            <span className="hidden text-bone/25 sm:inline">/</span>
            <span className="text-bone/80">{siteConfig.location}</span>
          </div>
        </div>

        {/* Center Oversized Editorial Display + Asymmetric Console Column */}
        <div className="my-auto grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-12">
          <div className="lg:col-span-8">
            <p
              data-hero-reveal
              className="mb-4 font-mono text-xs tracking-[0.18em] uppercase text-fog"
            >
              00 // CONTROL ROOM
            </p>

            <h1
              id="hero-heading"
              data-hero-reveal
              className="font-sans text-[clamp(3.6rem,13vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-bone"
            >
              <span className="block">ADITYA</span>
              <span className="flex items-baseline gap-3 sm:gap-5">
                <span>PANDEY</span>
                <SignalDot
                  size="md"
                  className="mb-2 h-3 w-3 sm:h-4 sm:w-4"
                />
              </span>
            </h1>
          </div>

          {/* Right Console Annotation + Schematic */}
          <div
            data-hero-reveal
            className="flex flex-col justify-between gap-6 border-l border-bone/15 pl-5 lg:col-span-4 lg:pb-3"
          >
            <div className="relative">
              <SketchSchematic className="h-20 w-44 text-bone/75" />
              <p className="mt-2 font-mono text-[11px] leading-relaxed tracking-[0.08em] uppercase text-fog">
                FIG 0.1 — APPLIED AI/ML &amp; SYSTEM ARCHITECTURE
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-signal hover:text-ink"
              >
                <span>Explore profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.1em] uppercase text-bone/75 underline decoration-bone/25 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Statement + Scroll Cue */}
        <div
          data-hero-reveal
          className="grid grid-cols-1 gap-8 border-t border-bone/12 pt-7 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-bone sm:text-3xl lg:text-[2.35rem]">
              I build{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-bone">
                practical
              </span>{" "}
              AI-powered systems.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-fog sm:text-lg">
              {siteConfig.supportingCopy}
            </p>
          </div>

          <div className="flex items-center justify-between lg:col-span-5 lg:justify-end lg:gap-6">
            <div className="hidden items-center gap-2 text-fog sm:flex">
              <SketchArrow className="h-7 w-14 text-bone/45" />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                Scroll down
              </span>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About section"
              className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-bone/18 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-bone/80 transition-colors hover:border-signal hover:text-bone"
            >
              <SignalDot size="xs" />
              <span>Section 01</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
