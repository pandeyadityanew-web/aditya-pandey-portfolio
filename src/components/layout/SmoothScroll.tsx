"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { getGsap, prefersReducedMotion } from "@/lib/animations/gsap";

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const { gsap, ScrollTrigger } = getGsap();
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleLenisLock = (event: Event) => {
      const locked = (event as CustomEvent<boolean>).detail;
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    window.addEventListener("lenis:lock", handleLenisLock);

    return () => {
      window.removeEventListener("lenis:lock", handleLenisLock);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
