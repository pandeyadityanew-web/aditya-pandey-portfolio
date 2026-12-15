"use client";

import { useRef } from "react";
import {
  getGsap,
  isFinePointer,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.22,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !isFinePointer() || prefersReducedMotion()) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;

    const { gsap } = getGsap();
    gsap.to(el, {
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-7, Math.min(7, dy)),
      duration: 0.22,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
    >
      {children}
    </div>
  );
}
