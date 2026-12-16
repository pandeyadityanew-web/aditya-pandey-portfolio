"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ProjectChapter } from "@/content/projects";
import { SignalDot } from "@/components/ui/SignalDot";

interface ProjectDetailsDisclosureProps {
  project: ProjectChapter;
  dark?: boolean;
}

export function ProjectDetailsDisclosure({
  project,
  dark = false,
}: ProjectDetailsDisclosureProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border-t ${
        dark ? "border-paper/15" : "border-ink/15"
      } pt-4`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`details-${project.id}`}
        onClick={() => setOpen((prev) => !prev)}
        className={`group inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase transition-colors ${
          dark
            ? "text-pale-yellow hover:text-signal"
            : "text-ink hover:text-signal"
        }`}
      >
        <span>
          {open ? "Hide Technical Details" : "Inspect Problem, Approach & Stack"}
        </span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={`details-${project.id}`}
          className="mt-6 grid grid-cols-1 gap-6 pb-2 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-4">
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.14em] uppercase text-signal">
                Problem
              </h4>
              <p
                className={`mt-1 text-sm leading-relaxed ${
                  dark ? "text-paper/80" : "text-ink-soft"
                }`}
              >
                {project.problem}
              </p>
            </div>
            <div>
              <h4
                className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
                  dark ? "text-pale-yellow" : "text-ink"
                }`}
              >
                Approach
              </h4>
              <p
                className={`mt-1 text-sm leading-relaxed ${
                  dark ? "text-paper/75" : "text-ink-soft"
                }`}
              >
                {project.approach}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h4
              className={`mb-2 font-mono text-[10px] tracking-[0.14em] uppercase ${
                dark ? "text-pale-yellow" : "text-ink"
              }`}
            >
              Key Features &amp; Architecture
            </h4>
            <ul
              className={`space-y-1.5 text-sm ${
                dark ? "text-paper/85" : "text-ink-soft"
              }`}
            >
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <SignalDot size="xs" className="mt-1.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4
              className={`mb-2 font-mono text-[10px] tracking-[0.14em] uppercase ${
                dark ? "text-paper/60" : "text-muted"
              }`}
            >
              Technology Stack
            </h4>
            <p
              className={`font-mono text-xs leading-relaxed ${
                dark ? "text-paper/85" : "text-ink"
              }`}
            >
              {project.stack.join(" · ")}
            </p>
            {project.note && (
              <p
                className={`mt-3 font-mono text-[11px] leading-relaxed ${
                  dark ? "text-pale-yellow/80" : "text-muted"
                }`}
              >
                {project.note}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
