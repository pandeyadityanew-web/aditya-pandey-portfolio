"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/content/site";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import { SketchBracket } from "@/components/ui/SketchAnnotation";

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
        duration: 0.6,
        stagger: 0.06,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative border-b border-ink/15 bg-paper py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          data-about-reveal
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-ink">
            <SignalDot size="sm" />
            <span>01 // ABOUT THE BUILDER</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
            TCET · MUMBAI · B.TECH AI &amp; ML
          </span>
        </div>

        {/* Manifesto Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline + Handwritten Margin Note + Identity Card */}
          <div data-about-reveal className="relative lg:col-span-5">
            <SketchBracket className="mb-4 h-7 w-7 text-ink/55" />
            <h2
              id="about-heading"
              className="font-sans text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl"
            >
              Still curious.{" "}
              <span className="block">
                <span className="bg-pale-yellow px-1.5 font-serif text-[1.08em] font-normal italic">
                  Always
                </span>{" "}
                building.
              </span>
            </h2>

            <p className="mt-4 font-hand text-2xl text-signal">
              less slide decks, more working systems ↗
            </p>

            {/* Compact Builder Identity Spec Box */}
            <div className="mt-8 border border-ink bg-paper-warm p-5 editorial-shadow">
              <div className="mb-3 flex items-center justify-between border-b border-ink/15 pb-2.5">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                  BUILDER DOSSIER
                </span>
                <SignalDot live size="xs" />
              </div>
              <dl className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <dt className="text-[10px] tracking-[0.12em] uppercase text-muted">
                    Academic Year
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    Third-Year B.Tech
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.12em] uppercase text-muted">
                    Discipline
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    AI &amp; Machine Learning
                  </dd>
                </div>
                <div className="col-span-2 border-t border-ink/10 pt-3">
                  <dt className="text-[10px] tracking-[0.12em] uppercase text-muted">
                    Institution
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    Thakur College of Engineering and Technology
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Scannable Manifesto Blocks */}
          <div data-about-reveal className="space-y-6 lg:col-span-7">
            <p className="border-l-4 border-signal pl-5 text-xl font-medium leading-[1.45] tracking-[-0.015em] text-ink sm:text-2xl">
              {siteConfig.about.lead}
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <div
                  key={index}
                  className="border border-ink/15 bg-paper-warm/70 p-5"
                >
                  <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                    NOTE 0{index + 1}
                  </span>
                  <p className="text-sm leading-[1.7] text-ink-soft sm:text-[0.975rem]">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Three Focus Pillars */}
        <div
          data-about-reveal
          className="mt-16 grid grid-cols-1 gap-6 border-t border-ink/15 pt-10 md:grid-cols-3 lg:mt-20"
        >
          {siteConfig.about.pillars.map((pillar, idx) => (
            <div
              key={pillar.code}
              className={`border border-ink p-5 ${
                idx === 1 ? "bg-pale-yellow/55" : "bg-paper-warm"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink/70">
                  {pillar.code}
                </span>
                <SignalDot size="xs" />
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
