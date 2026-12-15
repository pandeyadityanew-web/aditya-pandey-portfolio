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
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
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
      className="relative bg-bone py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          data-about-reveal
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-graphite">
            <SignalDot size="sm" />
            <span>{siteConfig.about.eyebrow}</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink/55">
            TCET · MUMBAI · B.TECH AI &amp; ML
          </span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Sketch Bracket */}
          <div data-about-reveal className="relative lg:col-span-5">
            <SketchBracket className="mb-4 h-7 w-7 text-ink/50" />
            <h2
              id="about-heading"
              className="font-sans text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Engineering systems that hold up{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                outside
              </span>{" "}
              a slide deck.
            </h2>

            <div className="mt-8 border-t border-ink/15 pt-5">
              <dl className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <dt className="text-[10px] tracking-[0.14em] uppercase text-ink/55">
                    Current Year
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    Third-Year B.Tech
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.14em] uppercase text-ink/55">
                    Discipline
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    AI &amp; Machine Learning
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div data-about-reveal className="space-y-6 lg:col-span-7">
            <p className="text-xl font-medium leading-[1.4] tracking-[-0.015em] text-ink sm:text-2xl">
              {siteConfig.about.lead}
            </p>
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.7] text-graphite sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Three Focus Pillars */}
        <div
          data-about-reveal
          className="mt-16 grid grid-cols-1 gap-8 border-t border-ink/15 pt-10 md:grid-cols-3 lg:mt-20"
        >
          {siteConfig.about.pillars.map((pillar) => (
            <div key={pillar.code} className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink/60">
                  {pillar.code}
                </span>
                <SignalDot size="xs" />
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-graphite">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
