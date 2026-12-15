"use client";

import { useEffect, useRef } from "react";
import { experienceEntries } from "@/content/experience";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";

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
      className="bg-bone py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-graphite">
              <SignalDot size="sm" />
              <span>03 // EXPERIENCE &amp; LEADERSHIP</span>
            </div>
            <h2
              id="experience-heading"
              className="font-sans text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
            >
              Operational{" "}
              <span className="font-serif text-[1.08em] font-normal italic">
                ledger.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-[0.06em] uppercase text-ink/60">
            Applied AI/ML internship work alongside student-chapter and
            community leadership.
          </p>
        </div>

        {/* Editorial Ledger */}
        <div className="divide-y divide-ink/15 border-b border-ink/15">
          {experienceEntries.map((entry, idx) => (
            <article
              key={entry.id}
              data-exp-row
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
            >
              {/* Date & Classification */}
              <div className="flex items-start justify-between gap-4 lg:col-span-4 lg:flex-col lg:justify-start">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.1em] uppercase text-ink">
                  <SignalDot
                    live={entry.period.includes("Present")}
                    size="xs"
                  />
                  <span>{entry.period}</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink/55">
                  0{idx + 1} {"//"}{" "}
                  {entry.type === "industry" ? "INDUSTRY" : "LEADERSHIP"}
                </span>
              </div>

              {/* Organization & Role */}
              <div className="lg:col-span-4">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  {entry.organization}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-[0.08em] uppercase text-graphite">
                  {entry.role}
                </p>
              </div>

              {/* Concise Summary & Highlights */}
              <div className="space-y-3 lg:col-span-4">
                <p className="text-sm leading-relaxed text-graphite">
                  {entry.summary}
                </p>
                <ul className="space-y-1.5">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-mono text-[11px] leading-relaxed text-ink/80"
                    >
                      <span className="text-signal" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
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
