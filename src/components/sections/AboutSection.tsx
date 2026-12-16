"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/content/site";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { SketchArrow } from "@/components/ui/SketchAnnotation";
import { PixelBuilderSprite } from "@/components/ui/PixelBuilderSprite";
import BlurText from "@/components/ui/blur-text";
import { ScrambleText } from "@/components/ui/ScrambleText";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 18,
        opacity: 0.2,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32 lg:py-36"
    >
      {/* Subtle notebook margin rule on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[max(1.5rem,calc(50%-40rem))] hidden w-px bg-signal/20 xl:block"
      />

      {/* Oversized cropped background numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 bottom-0 select-none font-serif text-[18rem] italic leading-none text-ink/[0.03] sm:text-[24rem]"
      >
        02
      </div>

      <div className="relative mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Top Notebook Margin Header */}
        <div
          data-about-reveal
          className="mb-12 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
            <SignalDot size="sm" />
            <ScrambleText text="02 // BUILDER'S NOTEBOOK" />
          </span>
          <span className="font-hand text-2xl text-signal">
            notebook // page 01
          </span>
        </div>

        {/* Overlapping Asymmetric Notebook Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Oversized Manifesto Headline + Handwritten Doodles */}
          <div data-about-reveal className="lg:col-span-6">
            <h2
              id="about-heading"
              className="font-sans text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-ink sm:text-6xl"
            >
              <BlurText
                text="Still curious. Always building."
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

            <div className="mt-6 flex items-center gap-4">
              <PixelBuilderSprite
                pose="notebook"
                interactive={false}
                className="w-16 shrink-0"
              />
              <SketchArrow className="h-7 w-14 text-ink/60" />
              <div>
                <p className="font-hand text-2xl text-ink/80">
                  less slide decks, more working systems
                </p>
                <span className="inline-block -rotate-1 bg-soft-green/45 px-2 py-0.5 font-hand text-base text-ink/80">
                  built from curiosity, not templates
                </span>
              </div>
            </div>

            {/* Unboxed Academic & Community Specs */}
            <div className="mt-12 space-y-5 border-l-2 border-ink/20 pl-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
                  EDUCATION // 2024–2028
                </p>
                <p className="mt-1 text-base font-semibold text-ink">
                  Thakur College of Engineering and Technology
                </p>
                <p className="font-mono text-xs text-ink/75">
                  Third-Year B.Tech — Artificial Intelligence &amp; Machine Learning
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
                  COMMUNITY &amp; LEADERSHIP
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  Secretary, ACM SIGAI Student Chapter (TCET) · Former Joint
                  Secretary, Rotaract Club of TCET
                </p>
              </div>
            </div>
          </div>

          {/* Right: Manifesto Narrative + Unboxed Margin Callouts */}
          <div data-about-reveal className="space-y-8 lg:col-span-6 lg:pt-4">
            <div className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-ink sm:text-2xl">
              <BlurText
                text={siteConfig.about.lead}
                effect="blur"
                animateBy="words"
                direction="bottom"
                staggerFrom="start"
                trigger="view"
                delay={35}
                stepDuration={0.35}
                blur={6}
                distance={16}
                loop={false}
              />
            </div>

            <div className="space-y-5 text-base leading-[1.75] text-ink-soft sm:text-lg">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Unboxed Three-Pillar Margin Notes */}
            <div className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-3">
              {siteConfig.about.pillars.map((pillar) => (
                <div key={pillar.code} className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-signal">
                    <SignalDot size="xs" />
                    {pillar.code}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
