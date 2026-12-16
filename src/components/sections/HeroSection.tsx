"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import {
  EASE,
  TIMING,
  getGsap,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { PixelBuilderSprite } from "@/components/ui/PixelBuilderSprite";
import { Magnetic } from "@/components/ui/Magnetic";
import { InteractivePaperGrid } from "@/components/ui/InteractivePaperGrid";
import { ScrambleText } from "@/components/ui/ScrambleText";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [buildHovered, setBuildHovered] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 20,
        opacity: 0.15,
        duration: TIMING.scene,
        stagger: 0.08,
        ease: EASE.out,
        clearProps: "transform,opacity",
      });

      gsap.fromTo(
        "[data-hero-strike]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: TIMING.scene,
          delay: 0.3,
          ease: EASE.inOut,
          transformOrigin: "left center",
        }
      );

      gsap.fromTo(
        "[data-hero-underline]",
        { strokeDashoffset: 140 },
        {
          strokeDashoffset: 0,
          duration: TIMING.scene,
          delay: 0.45,
          ease: EASE.out,
        }
      );

      gsap.to("[data-hero-watermark]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 10 });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] overflow-hidden bg-paper pt-[var(--nav-height)] text-ink"
    >
      <InteractivePaperGrid />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      {/* Giant faint background "?" watermark with subtle scroll drift */}
      <div
        data-hero-watermark
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.5}px, 0)`,
        }}
        className="pointer-events-none absolute -right-8 top-12 select-none font-serif text-[26rem] italic leading-none text-ink/[0.035] transition-transform duration-300 ease-out sm:right-8 sm:text-[36rem]"
      >
        ?
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-var(--nav-height))] max-w-[var(--container-max)] flex-col justify-between px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12">
        {/* Top Minimal Identity Line */}
        <div
          data-hero-reveal
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="inline-flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink/80">
            <SignalDot live size="xs" />
            <ScrambleText text="ADITYA PANDEY" className="font-semibold text-ink" />
            <span className="text-muted">·</span>
            <span>{siteConfig.roleLine}</span>
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
            Mumbai, India.
          </p>
        </div>

        {/* Center Full-Bleed Kinetic Typography & Illustrated Scene */}
        <div className="relative my-auto py-10 lg:py-12">
          <div
            data-hero-reveal
            className="mb-3 flex flex-wrap items-center gap-3 sm:ml-2"
          >
            <ScrambleText
              text="A WORK IN PROGRESS"
              className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted"
            />
            <span className="font-hand text-2xl text-signal">
              still figuring it out ↘
            </span>
            <span className="hidden rounded-sm border border-ink/15 bg-pale-yellow/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-ink sm:inline">
              question → idea → code
            </span>
          </div>

          <h1
            id="hero-heading"
            data-hero-reveal
            className="relative z-10 max-w-5xl font-sans text-[clamp(2.65rem,8.4vw,6.8rem)] font-bold leading-[0.91] tracking-[-0.045em] text-ink"
          >
            <span className="block">I DON&apos;T HAVE</span>

            <span className="flex flex-wrap gap-x-4">
              <span className="relative inline-block">
                <span className="text-ink/40">ALL THE</span>
                <span
                  data-hero-strike
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-signal sm:h-[6px]"
                />
              </span>
              <span className="relative inline-block">
                <span className="text-ink/40">ANSWERS.</span>
                <span
                  data-hero-strike
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-signal sm:h-[6px]"
                />
              </span>
            </span>

            <span className="mt-2 block">
              I{" "}
              <span
                tabIndex={0}
                onMouseEnter={() => setBuildHovered(true)}
                onMouseLeave={() => setBuildHovered(false)}
                onFocus={() => setBuildHovered(true)}
                onBlur={() => setBuildHovered(false)}
                onClick={() => setBuildHovered((prev) => !prev)}
                className="relative inline-block whitespace-nowrap bg-pale-yellow px-2.5 align-baseline focus-visible:outline-2 focus-visible:outline-signal cursor-pointer select-none"
              >
                {/* Fixed-width layout anchor prevents any width/line-wrap shift */}
                <span
                  className={`inline-block font-serif text-[1.06em] font-normal italic transition-opacity duration-200 ${
                    buildHovered ? "opacity-0" : "opacity-100 text-ink"
                  }`}
                >
                  BUILD
                </span>
                {/* Handwritten overlay centered inside the exact same box */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 flex items-center justify-center font-hand text-[1.06em] font-semibold text-signal transition-opacity duration-200 ${
                    buildHovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  BUILD
                </span>
                {/* Floating annotation */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-7 left-0 whitespace-nowrap font-hand text-lg font-medium tracking-normal text-signal transition-all duration-200 sm:text-xl ${
                    buildHovered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0"
                  }`}
                >
                  make → break → learn
                </span>
                {/* Scoped SVG underline strictly bound to BUILD */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 14"
                  preserveAspectRatio="none"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-signal"
                >
                  <path
                    data-hero-underline
                    d="M3 10C34 3 86 3 117 10"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="130"
                    strokeDashoffset={buildHovered ? 0 : 12}
                    className="transition-[stroke-dashoffset] duration-300 ease-out"
                  />
                </svg>
              </span>{" "}
              TO FIND THEM.
            </span>
          </h1>

          {/* Supporting Statement, Magnetic CTAs & Floating Pixel Builder */}
          <div
            data-hero-reveal
            className="relative mt-10 flex flex-col gap-10 lg:mt-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-xl space-y-6 lg:pb-4">
              <p className="text-lg leading-[1.55] text-ink-soft sm:text-xl">
                I build practical AI-powered systems — exploring ideas, solving
                problems and turning concepts into working technology.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <Magnetic>
                  <a
                    href="#work"
                    data-cursor="EXPLORE"
                    className="group inline-flex min-h-[46px] items-center gap-2 bg-ink px-6 py-2.5 font-mono text-xs font-medium tracking-[0.1em] uppercase text-paper transition-transform duration-200 active:scale-[0.98] hover:bg-signal"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    href="#about"
                    className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
                  >
                    <span>About Me</span>
                    <ArrowDown
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div
              style={{
                transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
              }}
              className="relative w-full max-w-[300px] self-end transition-transform duration-200 ease-out sm:max-w-[340px] lg:-mt-8"
            >
              <div
                aria-hidden="true"
                className="mb-1 flex items-center justify-between px-2 font-mono text-xs text-signal"
              >
                <span className="font-hand text-xl text-ink/70">
                  ? → idea → code
                </span>
                <span className="text-sm font-bold text-signal">✦</span>
              </div>

              <PixelBuilderSprite />
            </div>
          </div>
        </div>

        {/* Bottom Scroll Hint */}
        <div
          data-hero-reveal
          className="flex items-center justify-between pt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-muted"
        >
          <span>SCROLL TO ENTER THE WORKSPACE</span>
          <a
            href="#journey"
            className="inline-flex items-center gap-1.5 text-ink/75 transition-colors hover:text-signal"
          >
            <span>01→05 LOOP</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
