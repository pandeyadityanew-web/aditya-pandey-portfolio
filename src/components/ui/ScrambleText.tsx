"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?✦";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * Adapted from React Bits Decrypted Text:
 * Resolves characters smoothly on hover or focus, respecting reduced motion.
 */
export function ScrambleText({ text, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const triggerScramble = () => {
    if (prefersReducedMotion()) return;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "/" || char === "·") return char;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={triggerScramble}
      onFocus={triggerScramble}
      className={className}
    >
      {display}
    </span>
  );
}
