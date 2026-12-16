"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "top", code: "00", label: "Hero" },
  { id: "journey", code: "01", label: "Loop" },
  { id: "about", code: "02", label: "Notebook" },
  { id: "work", code: "03", label: "Work" },
  { id: "experience", code: "04", label: "Experience" },
  { id: "recognition", code: "05", label: "Recognition" },
  { id: "contact", code: "06", label: "Contact" },
];

export function ScrollProgressRail() {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Section index"
      className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 transition-opacity duration-300 xl:flex ${
        activeId === "top" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase"
          >
            <span
              className={`transition-opacity duration-200 ${
                isActive
                  ? "text-signal opacity-100"
                  : "text-muted opacity-0 group-hover:opacity-100"
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`inline-block h-1.5 transition-all duration-200 ${
                isActive
                  ? "w-5 bg-signal"
                  : "w-2 bg-ink/25 group-hover:w-4 group-hover:bg-ink"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
