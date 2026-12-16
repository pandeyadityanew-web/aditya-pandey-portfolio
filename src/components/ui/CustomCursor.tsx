"use client";

import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/animations/gsap";

interface TrailCell {
  gx: number;
  gy: number;
  alpha: number;
  color: string;
}

interface RippleCell {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const PIXEL_COLORS = ["#171713", "#FF4B1F", "#F0E8C9", "#B8C6A5"];
const CELL = 14;

/**
 * Single central cursor manager inspired by craft.wild.as:
 * - Canvas-based decaying pixel trail & click ripples (zero React state on move)
 * - Restrainted 6px pixel indicator + subtle idle spark after movement
 * - Contextual pill labels via [data-cursor] ("EXPLORE ↗", "VIEW ↗", "DRAG", "BUILD")
 * - Disabled on touch/coarse pointers, <768px screens, and prefers-reduced-motion
 */
export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const check = () => {
      const desktop = window.innerWidth >= 768;
      setEnabled(desktop && isFinePointer() && !prefersReducedMotion());
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const indicator = indicatorRef.current;
    const labelEl = labelRef.current;
    if (!canvas || !indicator || !labelEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number | null = null;
    let lastMoveTime = 0;
    let currentX = -100;
    let currentY = -100;
    let smoothX = -100;
    let smoothY = -100;
    let visible = false;
    let activeLabel = "";

    const trail = new Map<string, TrailCell>();
    const ripples: RippleCell[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const scheduleLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate DOM indicator without React state
      smoothX += (currentX - smoothX) * 0.28;
      smoothY += (currentY - smoothY) * 0.28;
      indicator.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0)`;
      indicator.style.opacity = visible ? "1" : "0";

      // Draw & decay pixel trail
      trail.forEach((cell, key) => {
        ctx.fillStyle = cell.color;
        ctx.globalAlpha = cell.alpha * 0.48;
        ctx.fillRect(
          cell.gx * CELL + 1,
          cell.gy * CELL + 1,
          CELL - 2,
          CELL - 2
        );
        cell.alpha -= 0.032;
        if (cell.alpha <= 0.02) {
          trail.delete(key);
        }
      });

      // Draw & expand click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        ctx.globalAlpha = rp.alpha * 0.7;
        ctx.strokeStyle = "#FF4B1F";
        ctx.lineWidth = 1.5;
        const size = rp.radius * 2;
        ctx.strokeRect(
          Math.round(rp.x - rp.radius),
          Math.round(rp.y - rp.radius),
          Math.round(size),
          Math.round(size)
        );
        rp.radius += 2.6;
        rp.alpha -= 0.045;
        if (rp.alpha <= 0.02) {
          ripples.splice(i, 1);
        }
      }

      // Subtle idle pixel spark after movement settles
      const idleElapsed = now - lastMoveTime;
      if (visible && !activeLabel && idleElapsed > 900) {
        const pulse = (Math.sin(now * 0.004) + 1) * 0.5;
        const orbit = 10 + pulse * 3;
        ctx.globalAlpha = 0.35 + pulse * 0.3;
        ctx.fillStyle = "#FF4B1F";
        ctx.fillRect(Math.round(smoothX + orbit), Math.round(smoothY - 2), 3, 3);
        ctx.fillStyle = "#171713";
        ctx.fillRect(Math.round(smoothX - orbit - 3), Math.round(smoothY - 2), 3, 3);
      }

      ctx.globalAlpha = 1;

      const settled =
        Math.abs(currentX - smoothX) < 0.3 && Math.abs(currentY - smoothY) < 0.3;
      if (trail.size > 0 || ripples.length > 0 || !settled || (visible && !activeLabel)) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      // Yield to Elias's built-in InkCursor inside #top
      if (target?.closest("#top")) {
        visible = false;
        indicator.style.opacity = "0";
        return;
      }

      currentX = e.clientX;
      currentY = e.clientY;
      if (!visible) {
        smoothX = currentX;
        smoothY = currentY;
      }
      visible = true;
      lastMoveTime = performance.now();

      // Add pixel trail cell (throttled naturally by grid cell key)
      const gx = Math.floor(currentX / CELL);
      const gy = Math.floor(currentY / CELL);
      const key = `${gx},${gy}`;
      if (!trail.has(key)) {
        const color =
          PIXEL_COLORS[(gx + gy) % PIXEL_COLORS.length] ?? "#FF4B1F";
        trail.set(key, { gx, gy, alpha: 1, color });
      }

      // Contextual label check via closest [data-cursor]
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = cursorEl?.dataset.cursor ?? "";
      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        labelEl.textContent = nextLabel;
        indicator.dataset.active = nextLabel ? "true" : "false";
      }

      scheduleLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ripples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 1 });
      scheduleLoop();
    };

    const onLeave = () => {
      visible = false;
      indicator.style.opacity = "0";
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden md:block"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
      />
      <div
        ref={indicatorRef}
        data-active="false"
        className="group fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-150"
      >
        {/* Idle 6x6 Signal Pixel Dot */}
        <span className="block h-2 w-2 bg-signal transition-transform duration-150 group-data-[active=true]:scale-0" />
        {/* Contextual Pill */}
        <span
          ref={labelRef}
          className="absolute left-2 top-2 whitespace-nowrap border border-ink bg-pale-yellow px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-ink opacity-0 transition-opacity duration-150 group-data-[active=true]:opacity-100"
        />
      </div>
    </div>
  );
}
