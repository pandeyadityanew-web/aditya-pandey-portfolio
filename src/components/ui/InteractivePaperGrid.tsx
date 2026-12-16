"use client";

import { useEffect, useRef } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/animations/gsap";

/**
 * Adapted from 21st.dev Interactive Grid / Interactive Dots concepts
 * for the warm Paper (#F7F5EF) / Pale Yellow (#F0E8C9) / Signal (#FF4B1F) system.
 * Uses a lightweight HTML5 Canvas paused when off-screen.
 */
export function InteractivePaperGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const fine = isFinePointer();

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let inView = true;
    const cellSize = 44;

    const pointer = { x: -9999, y: -9999 };
    const trail = new Map<string, number>();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(23, 23, 19, 0.045)";
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const render = () => {
      if (!inView || reduced || !fine) return;

      drawStatic();

      trail.forEach((alpha, key) => {
        const [gx, gy] = key.split(",").map(Number);
        ctx.fillStyle = `rgba(240, 232, 201, ${alpha * 0.85})`;
        ctx.fillRect(gx * cellSize + 1, gy * cellSize + 1, cellSize - 2, cellSize - 2);

        // Tiny signal dot at cell corner
        ctx.fillStyle = `rgba(255, 75, 31, ${alpha * 0.55})`;
        ctx.fillRect(gx * cellSize - 1, gy * cellSize - 1, 3, 3);

        const next = alpha - 0.025;
        if (next <= 0.01) {
          trail.delete(key);
        } else {
          trail.set(key, next);
        }
      });

      if (trail.size > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || !fine || e.pointerType !== "mouse" || !inView) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;

      if (pointer.x < 0 || pointer.y < 0 || pointer.x > width || pointer.y > height) {
        return;
      }

      const gx = Math.floor(pointer.x / cellSize);
      const gy = Math.floor(pointer.y / cellSize);
      trail.set(`${gx},${gy}`, 1);

      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
          })
        : null;
    observer?.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
