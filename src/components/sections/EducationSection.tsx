"use client";

import { educationEntries } from "@/content/education";
import { SignalDot } from "@/components/ui/SignalDot";
import BlurText from "@/components/ui/blur-text";

export function EducationSection() {
  const [btech, ...schooling] = educationEntries;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-pale-yellow/45 py-20 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
              <SignalDot size="sm" />
              <span>04 // EDUCATION</span>
            </p>
            <h2
              id="education-heading"
              className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl"
            >
              <BlurText
                text="Academic grounding."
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
          <p className="font-hand text-2xl text-ink/75">
            semester-wise SGPAs
          </p>
        </div>

        {/* Primary Undergraduate Record (Unboxed Editorial Layout) */}
        <div className="grid grid-cols-1 gap-10 border-t border-ink/20 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-signal">
              {btech.period}
            </span>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              {btech.institution}
            </h3>
            <p className="mt-1 text-base text-ink-soft">{btech.credential}</p>
          </div>

          {btech.semesters && (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7">
              {btech.semesters.map((sem) => (
                <div key={sem.semester} className="border-l-2 border-ink/25 pl-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                    {sem.semester}
                  </p>
                  <p className="mt-1 font-sans text-4xl font-bold tracking-tight text-ink tabular-nums">
                    {sem.gpa}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] uppercase text-ink/55">
                    SGPA
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Schooling */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-ink/20 pt-8 sm:grid-cols-2">
          {schooling.map((item) => (
            <div key={item.id} className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  {item.institution}
                </h3>
                <p className="font-mono text-xs text-ink-soft">
                  {item.credential}
                </p>
              </div>
              {item.result && (
                <span className="font-mono text-2xl font-bold text-ink tabular-nums">
                  {item.result}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
