"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { SketchArrow } from "@/components/ui/SketchAnnotation";
import { PixelBuilderCanvas } from "@/components/ui/PixelBuilderCanvas";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 18,
        opacity: 0.15,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.fromTo(
        "[data-hero-strike]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          delay: 0.35,
          ease: "power2.inOut",
          transformOrigin: "left center",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-ink/15 bg-paper pt-[var(--nav-height)] text-ink"
    >
      {/* Subtle paper grain */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-[var(--container-max)] px-5 pb-14 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12 lg:pb-20 lg:pt-14">
        {/* Top Identity Strip */}
        <div
          data-hero-reveal
          className="flex flex-col gap-3 border-b border-ink/15 pb-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="inline-flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase text-ink">
            <SignalDot live size="sm" />
            <span className="font-semibold">ADITYA PANDEY</span>
            <span className="text-muted">/</span>
            <span className="text-ink/75">{siteConfig.roleLine}</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
            <span>Mumbai, India.</span>
            <span className="rounded-sm border border-ink/20 bg-pale-yellow px-2 py-0.5 text-[10px] font-medium text-ink">
              OPEN TO BUILD
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Sketchbook Composition */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Oversized Typographic Thesis */}
          <div className="lg:col-span-8">
            <div data-hero-reveal className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted">
                00 // FIELD NOTE
              </span>
              <span className="font-hand text-xl text-signal">
                still figuring it out →
              </span>
            </div>

            <h1
              id="hero-heading"
              data-hero-reveal
              className="font-sans text-[clamp(2.5rem,7.2vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ink"
            >
              <span className="block">I DON&apos;T HAVE</span>
              <span className="flex flex-wrap gap-x-3">
                <span className="relative inline-block">
                  <span className="text-ink/45">ALL THE</span>
                  <span
                    data-hero-strike
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-signal sm:h-[6px]"
                  />
                </span>
                <span className="relative inline-block">
                  <span className="text-ink/45">ANSWERS.</span>
                  <span
                    data-hero-strike
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-signal sm:h-[6px]"
                  />
                </span>
              </span>
              <span className="mt-2 block">
                I{" "}
                <span className="relative inline-block bg-pale-yellow px-2 font-serif text-[1.08em] font-normal italic text-ink">
                  BUILD
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 14"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full text-signal"
                  >
                    <path
                      d="M2 9C32 3 82 3 118 10"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                TO FIND THEM.
              </span>
            </h1>

            {/* Supporting Statement + Handwritten Annotation */}
            <div
              data-hero-reveal
              className="mt-9 grid grid-cols-1 gap-6 border-t border-ink/15 pt-7 sm:grid-cols-12 sm:items-start"
            >
              <div className="sm:col-span-8">
                <p className="max-w-2xl text-lg leading-[1.55] text-ink-soft sm:text-xl">
                  I build practical AI-powered systems — exploring ideas,
                  solving problems and turning concepts into working technology.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-ink bg-ink px-6 py-2.5 font-mono text-xs font-medium tracking-[0.1em] uppercase text-paper editorial-shadow-signal transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-signal"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#about"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-ink/25 bg-paper-warm px-5 py-2.5 font-mono text-xs tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink hover:bg-pale-yellow"
                  >
                    <span>About Me</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="hidden items-start gap-2 sm:col-span-4 sm:flex sm:flex-col sm:items-end">
                <SketchArrow className="h-8 w-16 text-ink/65" />
                <p className="text-right font-hand text-lg leading-snug text-ink/75">
                  3rd-year B.Tech AI &amp; ML
                  <br />
                  building in public
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Original Interactive Pixel Builder Workstation */}
          <div data-hero-reveal className="lg:col-span-4 lg:mt-4">
            <PixelBuilderCanvas />

            <div className="mt-4 flex items-center justify-between border border-ink/15 bg-soft-green/35 px-3.5 py-2.5">
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink/80">
                NOTE // ORIGINAL SPRITE
              </span>
              <span className="font-hand text-base text-ink">
                zero stock photos
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
