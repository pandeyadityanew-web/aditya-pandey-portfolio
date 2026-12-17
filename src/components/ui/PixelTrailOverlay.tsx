"use client";

import { useEffect, useState } from "react";
import PixelTrail from "@/components/ui/pixel-trail";
import { isFinePointer, prefersReducedMotion } from "@/lib/animations/gsap";

function hasWebGL2(): boolean {
  if (typeof window === "undefined" || !("WebGL2RenderingContext" in window)) {
    return false;
  }
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2"));
  } catch {
    return false;
  }
}

export function PixelTrailOverlay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fineMq = window.matchMedia("(pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const desktop = window.innerWidth >= 768;
      setEnabled(
        desktop && isFinePointer() && !prefersReducedMotion() && hasWebGL2()
      );
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    fineMq.addEventListener("change", evaluate);
    motionMq.addEventListener("change", evaluate);

    return () => {
      window.removeEventListener("resize", evaluate);
      fineMq.removeEventListener("change", evaluate);
      motionMq.removeEventListener("change", evaluate);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <PixelTrail
        gridSize={56}
        trailSize={0.025}
        maxAge={300}
        interpolate={2.3}
        color="#ff6f0b"
        trailColor="#fda568"
        shape="square"
        gap={0.12}
        decay="fade"
        flow={0}
        gravity={0}
        sparkle={0}
        shine={0.45}
        glow={0.18}
        clickBurst={false}
        gooeyFilter={false}
      />
    </div>
  );
}
