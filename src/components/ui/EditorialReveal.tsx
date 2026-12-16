"use client";

import { useEffect, useRef } from "react";
import {
  EASE,
  TIMING,
  getGsap,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Adapted from React Bits Blur Text & 21st.dev Text Reveal:
 * Subtle GSAP un-blur + upward settle on scroll entry with immediateRender: false.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 16,
        opacity: 0.25,
        filter: "blur(4px)",
        duration: TIMING.scene,
        delay,
        ease: EASE.out,
        immediateRender: false,
        clearProps: "transform,opacity,filter",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 86%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
