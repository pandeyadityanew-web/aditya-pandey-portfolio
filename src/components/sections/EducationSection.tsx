"use client";

import { useEffect, useRef } from "react";
import { educationEntries } from "@/content/education";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-edu-reveal]", {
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

  const [btech, ...schooling] = educationEntries;

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="bg-ink py-20 text-bone sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 border-b border-bone/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-fog">
              <SignalDot size="sm" />
              <span>04 // EDUCATION</span>
            </div>
            <h2
              id="education-heading"
              className="font-sans text-3xl font-semibold tracking-[-0.03em] text-bone sm:text-5xl"
            >
              Academic{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                foundation.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-[0.06em] uppercase text-fog">
            Undergraduate engineering in AI &amp; Machine Learning with
            documented semester results.
          </p>
        </div>

        {/* Primary Undergraduate Block */}
        <div
          data-edu-reveal
          className="rounded-lg border border-bone/15 bg-ink-elevated p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-bone/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
                UNDERGRADUATE // {btech.period}
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-bone sm:text-3xl">
                {btech.institution}
              </h3>
              <p className="mt-1 text-base text-bone/80">{btech.credential}</p>
            </div>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-fog">
              SEMESTER SGPAs
            </span>
          </div>

          {btech.semesters && (
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {btech.semesters.map((sem) => (
                <div
                  key={sem.semester}
                  className="rounded-md border border-bone/12 bg-ink p-4"
                >
                  <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-fog">
                    {sem.semester}
                  </p>
                  <p className="mt-2 font-sans text-3xl font-semibold tracking-tight text-bone tabular-nums">
                    {sem.gpa}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Secondary & Higher Secondary */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {schooling.map((item) => (
            <div
              key={item.id}
              data-edu-reveal
              className="flex flex-col justify-between rounded-lg border border-bone/15 bg-ink-elevated/60 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-fog">
                  {item.period}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-bone">
                  {item.institution}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-bone/70">
                  {item.credential}
                </p>
              </div>
              {item.result && (
                <div className="mt-4 sm:mt-0 sm:text-right">
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fog">
                    SCORE
                  </p>
                  <p className="mt-1 font-sans text-2xl font-semibold tracking-tight text-bone tabular-nums">
                    {item.result}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Anchor for Phase 3 Recognition section so nav link resolves cleanly */}
        <div id="recognition" className="sr-only" aria-hidden="true" />
      </div>
    </section>
  );
}
