"use client";

import { useState } from "react";
import {
  SiPython,
  SiC,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFastapi,
  SiFlask,
  SiPostgresql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiJupyter,
  SiGooglegemini,
} from "react-icons/si";
import { recognitions, certifications } from "@/content/recognition";
import { skillCategories } from "@/content/skills";
import { projects } from "@/content/projects";
import { SignalDot } from "@/components/ui/SignalDot";
import BlurText from "@/components/ui/blur-text";
import { LogoLoop, type LogoItem } from "@/components/ui/logo-loop";

const VERIFIED_TECH_LOGOS: LogoItem[] = [
  { node: <SiPython />, title: "Python", ariaLabel: "Python", hoverColor: "#3776AB" },
  { node: <SiC />, title: "C", ariaLabel: "C", hoverColor: "#A8B9CC" },
  { node: <SiJavascript />, title: "JavaScript", ariaLabel: "JavaScript", hoverColor: "#F7DF1E" },
  { node: <SiTypescript />, title: "TypeScript", ariaLabel: "TypeScript", hoverColor: "#3178C6" },
  { node: <SiReact />, title: "React", ariaLabel: "React", hoverColor: "#61DAFB" },
  { node: <SiNextdotjs />, title: "Next.js", ariaLabel: "Next.js", hoverColor: "#171713" },
  { node: <SiHtml5 />, title: "HTML5", ariaLabel: "HTML5", hoverColor: "#E34F26" },
  { node: <SiCss />, title: "CSS3", ariaLabel: "CSS3", hoverColor: "#1572B6" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", ariaLabel: "Tailwind CSS", hoverColor: "#06B6D4" },
  { node: <SiFastapi />, title: "FastAPI", ariaLabel: "FastAPI", hoverColor: "#009688" },
  { node: <SiFlask />, title: "Flask", ariaLabel: "Flask", hoverColor: "#171713" },
  { node: <SiPostgresql />, title: "PostgreSQL", ariaLabel: "PostgreSQL", hoverColor: "#4169E1" },
  { node: <SiSupabase />, title: "Supabase", ariaLabel: "Supabase", hoverColor: "#3ECF8E" },
  { node: <SiGit />, title: "Git", ariaLabel: "Git", hoverColor: "#F05032" },
  { node: <SiGithub />, title: "GitHub", ariaLabel: "GitHub", hoverColor: "#171713" },
  { node: <SiPandas />, title: "Pandas", ariaLabel: "Pandas", hoverColor: "#150458" },
  { node: <SiNumpy />, title: "NumPy", ariaLabel: "NumPy", hoverColor: "#013243" },
  { node: <SiScikitlearn />, title: "Scikit-learn", ariaLabel: "Scikit-learn", hoverColor: "#F7931E" },
  { node: <SiJupyter />, title: "Jupyter", ariaLabel: "Jupyter", hoverColor: "#F37626" },
  { node: <SiGooglegemini />, title: "Google Gemini", ariaLabel: "Google Gemini", hoverColor: "#8E75B2" },
];

export function RecognitionSkillsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="bg-paper py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Recognition Stamps */}
        <div className="mb-16">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ink">
                <SignalDot size="sm" />
                <span>05 // RECOGNITION &amp; CERTIFICATIONS</span>
              </p>
              <h2
                id="recognition-heading"
                className="font-sans text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl"
              >
                <BlurText
                  text="Milestones along the way."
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
              verified stamps &amp; cohorts
            </p>
          </div>

          {/* Stamp-like Achievement Visuals */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recognitions.map((item, idx) => (
              <div
                key={item.id}
                className={`relative border-2 border-dashed border-ink/35 bg-paper-warm p-5 ${
                  idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                } transition-transform hover:rotate-0`}
              >
                <span className="inline-block bg-pale-yellow px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-ink">
                  {item.category}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 font-hand text-lg text-ink/75">
                  {item.context}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
              CERTIFICATIONS
            </span>
            {certifications.map((cert) => (
              <div key={cert.id} className="text-sm">
                <span className="font-semibold text-ink">{cert.title}</span>{" "}
                <span className="font-mono text-xs text-muted">
                  · {cert.issuer} ({cert.date})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Skill Map */}
        <div className="border-t border-ink/20 pt-16">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.16em] uppercase text-signal">
                TECHNICAL CONSTELLATION
              </p>
              <h3 className="font-sans text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                Tools &amp; foundations{" "}
                <span className="font-hand text-3xl font-normal text-ink/75">
                  (filter by project)
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedProjectId === null}
                onClick={() => setSelectedProjectId(null)}
                className={`min-h-[36px] border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                  selectedProjectId === null
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/25 bg-paper text-ink hover:border-ink"
                }`}
              >
                All
              </button>
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  aria-pressed={selectedProjectId === proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`min-h-[36px] border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                    selectedProjectId === proj.id
                      ? "border-signal bg-signal text-paper"
                      : "border-ink/25 bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {proj.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="space-y-3">
                <h4 className="border-b border-ink/15 pb-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                  {cat.label}
                </h4>
                <ul className="space-y-2">
                  {cat.items.map((skill) => {
                    const isHighlighted =
                      selectedProjectId !== null &&
                      skill.projects.includes(selectedProjectId);
                    const isDimmed =
                      selectedProjectId !== null && !isHighlighted;
                    return (
                      <li
                        key={skill.name}
                        className={`font-mono text-xs transition-opacity ${
                          isHighlighted
                            ? "inline-block bg-pale-yellow px-1.5 py-0.5 font-semibold text-ink"
                            : isDimmed
                            ? "text-ink/30"
                            : "text-ink-soft"
                        }`}
                      >
                        {skill.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Continuous Editorial Tech Logo Loop */}
          <div className="mt-14 border-t border-ink/15 pt-8">
            <p className="mb-5 font-mono text-[11px] tracking-[0.16em] uppercase text-muted">
              TOOLS I WORK WITH
            </p>
            <div className="w-full overflow-hidden text-ink/60">
              <LogoLoop
                logos={VERIFIED_TECH_LOGOS}
                speed={80}
                direction="left"
                layout="line"
                logoHeight={32}
                gap={52}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                fadeOutColor="#F7F5EF"
                draggable
                intro
                muted={0.55}
                ariaLabel="Technologies and tools"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
