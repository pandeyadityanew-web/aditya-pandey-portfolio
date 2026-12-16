"use client";

import { useEffect, useRef } from "react";
import { experienceEntries } from "@/content/experience";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";
import BlurText from "@/components/ui/blur-text";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-exp-row]", {
        y: 16,
        opacity: 0.2,
        duration: 0.6,
        stagger: 0.08,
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
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="bg-paper py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
              <SignalDot size="sm" />
              <span>03 // EXPERIENCE &amp; LEADERSHIP</span>
            </p>
            <h2
              id="experience-heading"
              className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl"
            >
              <BlurText
                text="Where I've contributed."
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
          </div>
          <p className="font-hand text-2xl text-signal">
            applied AI/ML + student chapters
          </p>
        </div>

        {/* Unboxed Visual Timeline */}
        <div className="relative space-y-12 pl-7 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:border-l before:border-dashed before:border-ink/30 sm:pl-10">
          {experienceEntries.map((entry, idx) => (
            <article
              key={entry.id}
              data-exp-row
              className="relative grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-1.5 h-4 w-4 rounded-full border-2 border-paper sm:-left-10 ${
                  entry.period.includes("Present") ? "bg-signal" : "bg-ink"
                }`}
              />

              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
                  0{idx + 1} {"//"}{" "}
                  {entry.type === "industry" ? "INDUSTRY" : "LEADERSHIP"}
                </span>
                <p className="mt-1 font-hand text-2xl text-signal">
                  {entry.period}
                </p>
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">
                  {entry.organization}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-[0.08em] uppercase text-ink-soft">
                  {entry.role}
                </p>
              </div>

              <div className="space-y-2 lg:col-span-4">
                <p className="text-sm leading-relaxed text-ink-soft">
                  {entry.summary}
                </p>
                <ul className="space-y-1">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[11px] leading-relaxed text-ink/80"
                    >
                      — {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
