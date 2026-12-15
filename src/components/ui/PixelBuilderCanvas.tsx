"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import { SignalDot } from "@/components/ui/SignalDot";

/**
 * 32x24 original pixel-art builder workstation sprite.
 * Legend:
 *  . = transparent
 *  K = #171713 (Ink)
 *  P = #F7F5EF (Paper)
 *  Y = #F0E8C9 (Pale Yellow)
 *  G = #B8C6A5 (Soft Green)
 *  O = #FF4B1F (Signal Orange)
 *  M = #88867D (Muted Grey)
 *  D = #2B2B25 (Dark Graphite)
 */
const SPRITE_ROWS: string[] = [
  "................................",
  ".......Y........................",
  "......YYY.............O.........",
  ".......Y.............OOO........",
  "......................O.........",
  "...KKKKKKKKKKKK...KKKKKKKKKK....",
  "..KDDDDDDDDDDDDK.KDDDDDDDDDDK...",
  "..KDPPPPPPDDDDDK.KDGGGGGGGGDK...",
  "..KDPPOOPPPDDDDK.KDGKKKKKKGDK...",
  "..KDPPPPPPPDDDDK.KDGKYYYYKGDK...",
  "..KDDDDDDDDDDDDK.KDDDDDDDDDDK...",
  "...KKKKKKKKKKKK...KKKKKKKKKK....",
  ".......KKKK...........KKKK......",
  "......KKKKKK.........KKKKKK.....",
  "...........KKKKKK...............",
  "..........KKKKKKKK..............",
  ".........KKYYYYYYKK.............",
  "........KKYYYYYYYYKK....KK......",
  "........KGGGGGGGGGGK...KPPK.....",
  "........KGGGGGGGGGGK...KPPKK....",
  ".......KKKKKKKKKKKKKK..KKKK.....",
  "..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
  "..KYYYYYYYYYYYYYYYYYYYYYYYYYYK..",
  "..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
];

const PALETTE: Record<string, string> = {
  K: "#171713",
  P: "#F7F5EF",
  Y: "#F0E8C9",
  G: "#B8C6A5",
  O: "#FF4B1F",
  M: "#88867D",
  D: "#2B2B25",
};

const COLS = 32;
const ROWS = 24;

export function PixelBuilderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resolved, setResolved] = useState(false);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const animRef = useRef<number | null>(null);
  const resolutionRef = useRef<number>(0); // 0 = coarse/pixelated, 1 = crisp

  const drawFrame = useCallback(
    (progress: number, cursor: { x: number; y: number } | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      ctx.imageSmoothingEnabled = false;

      // Clear with warm paper-tinted background
      ctx.fillStyle = "#EFECE2";
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = "rgba(23, 23, 19, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 16) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 16) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Coarse block factor interpolates from 3x3 grouped blocks -> 1x1 crisp sprite
      const blockStep = progress > 0.65 ? 1 : progress > 0.3 ? 2 : 3;
      const cellW = width / COLS;
      const cellH = height / ROWS;

      for (let r = 0; r < ROWS; r += blockStep) {
        for (let c = 0; c < COLS; c += blockStep) {
          // Sample representative pixel inside block
          let char = SPRITE_ROWS[r]?.[c] ?? ".";
          if (blockStep > 1 && char === ".") {
            // Find first non-empty pixel in the coarse block so silhouette stays readable
            outer: for (let br = 0; br < blockStep; br++) {
              for (let bc = 0; bc < blockStep; bc++) {
                const candidate = SPRITE_ROWS[r + br]?.[c + bc];
                if (candidate && candidate !== ".") {
                  char = candidate;
                  break outer;
                }
              }
            }
          }

          if (char === ".") continue;
          const color = PALETTE[char];
          if (!color) continue;

          const px = Math.floor(c * cellW);
          const py = Math.floor(r * cellH);
          const pw = Math.ceil(cellW * blockStep);
          const ph = Math.ceil(cellH * blockStep);

          ctx.fillStyle = color;
          ctx.fillRect(px, py, pw, ph);
        }
      }

      // Cursor-proximity signal highlight
      if (cursor) {
        const snapX = Math.floor(cursor.x / cellW) * cellW;
        const snapY = Math.floor(cursor.y / cellH) * cellH;
        ctx.strokeStyle = "#FF4B1F";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(snapX, snapY, cellW * 2, cellH * 2);
      }
    },
    []
  );

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      resolutionRef.current = 1;
      drawFrame(1, null);
      return;
    }

    const target = resolved ? 1 : 0.15;

    const step = () => {
      const current = resolutionRef.current;
      const next = current + (target - current) * 0.16;
      resolutionRef.current = Math.abs(target - next) < 0.01 ? target : next;
      drawFrame(resolutionRef.current, pointerPos);

      if (resolutionRef.current !== target) {
        animRef.current = window.requestAnimationFrame(step);
      }
    };

    animRef.current = window.requestAnimationFrame(step);
    return () => {
      if (animRef.current !== null) {
        window.cancelAnimationFrame(animRef.current);
      }
    };
  }, [resolved, pointerPos, drawFrame]);

  // Initial draw
  useEffect(() => {
    drawFrame(prefersReducedMotion() ? 1 : 0.15, null);
  }, [drawFrame]);

  return (
    <div className="border border-ink bg-paper-warm p-3 editorial-shadow">
      <div className="mb-2.5 flex items-center justify-between border-b border-ink/15 pb-2">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-ink">
          <SignalDot live size="xs" />
          <span>FIG. 00 // BUILDER WORKSTATION</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
          {resolved ? "CRISP 1:1" : "DITHERED"}
        </span>
      </div>

      <div
        className="relative overflow-hidden border border-ink/20 bg-paper-warm"
        onMouseEnter={() => setResolved(true)}
        onMouseLeave={() => {
          setResolved(false);
          setPointerPos(null);
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const scaleX = 320 / rect.width;
          const scaleY = 240 / rect.height;
          setPointerPos({
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
          });
        }}
      >
        <canvas
          ref={canvasRef}
          width={320}
          height={240}
          className="block h-auto w-full cursor-crosshair"
          aria-label="Original pixel-art illustration of a builder at a dual-monitor workstation"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <p className="font-hand text-base leading-none text-ink/80">
          hover or tap to sharpen →
        </p>
        <button
          type="button"
          onClick={() => setResolved((prev) => !prev)}
          className="min-h-[32px] border border-ink bg-paper px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-ink transition-colors hover:bg-pale-yellow"
        >
          {resolved ? "Pixelate" : "Resolve"}
        </button>
      </div>
    </div>
  );
}
