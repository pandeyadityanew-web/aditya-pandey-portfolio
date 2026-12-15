"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

export type BuilderPose =
  | "workstation"
  | "exploring"
  | "questioning"
  | "building"
  | "testing"
  | "improving"
  | "notebook";

/**
 * Shared 16x16 character head/torso core + pose-specific prop/expression
 * so the exact same pixel builder character evolves across the website.
 *
 * Legend:
 *  . = transparent
 *  K = #171713 (Ink)
 *  P = #F7F5EF (Paper)
 *  Y = #F0E8C9 (Pale Yellow)
 *  G = #B8C6A5 (Soft Green)
 *  O = #FF4B1F (Signal Orange)
 *  D = #2B2B25 (Dark Graphite)
 */
const WORKSTATION_SPRITE: string[] = [
  "................................",
  "......Y.........................",
  ".....YYY..............O.........",
  "......Y..............OOO........",
  "......................O.........",
  "..KKKKKKKKKKKK....KKKKKKKKKK....",
  ".KDDDDDDDDDDDDK..KDDDDDDDDDDK...",
  ".KDPPPPPPDDDDDK..KDGGGGGGGGDK...",
  ".KDPPOOPPPDDDDK..KDGKKKKKKGDK...",
  ".KDPPPPPPPDDDDK..KDGKYYYYKGDK...",
  ".KDDDDDDDDDDDDK..KDDDDDDDDDDK...",
  "..KKKKKKKKKKKK....KKKKKKKKKK....",
  "......KKKK............KKKK......",
  ".....KKKKKK..........KKKKKK.....",
  "..........KKKKKK................",
  ".........KKKKKKKK...............",
  "........KKYYYYYYKK..............",
  ".......KKYYYYYYYYKK....KK.......",
  ".......KGGGGGGGGGGK...KPPK......",
  ".......KGGGGGGGGGGK...KPPKK.....",
  "......KKKKKKKKKKKKKK..KKKK......",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
  ".KYYYYYYYYYYYYYYYYYYYYYYYYYYK...",
  ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
];

const POSE_SPRITES: Record<Exclude<BuilderPose, "workstation">, string[]> = {
  exploring: [
    ".........OOO....",
    "........O...O...",
    "......KKKKKK....",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGK.",
    "...KGGKGGGGKGGK.",
    "....KKGGGGGGKK..",
    "......KK..KK....",
    "......KK..KK....",
    ".....KKK..KKK...",
    "................",
  ],
  questioning: [
    ".......OOO......",
    "......O...O.....",
    "........OO......",
    "........O.......",
    "......KKKKKK....",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGK.",
    "....KKGGGGGGKK..",
    "......KK..KK....",
    ".....KKK..KKK...",
    "................",
  ],
  building: [
    "............OO..",
    "...........OYYO.",
    "......KKKKKKOO..",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGKO",
    "...KGGKGGGGKGGKO",
    "....KKKKKKKKKK..",
    "......KK..KK....",
    ".....KKK..KKK...",
    "................",
    "................",
  ],
  testing: [
    "......KKKKKK....",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGK.",
    "....KKGGGGGGKK..",
    "......KK..KK....",
    "..GGGGGGGGGGGG..",
    "..GOOOOOOOOOOG..",
    "..KKKKKKKKKKKK..",
    ".....KKK..KKK...",
    "................",
    "................",
  ],
  improving: [
    ".......Y........",
    "......YYY...O...",
    ".......Y...OOO..",
    "............O...",
    "......KKKKKK....",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGK.",
    "....KKGGGGGGKK..",
    "......KK..KK....",
    ".....KKK..KKK...",
    "................",
  ],
  notebook: [
    "......KKKKKK....",
    ".....KDDDDDDK...",
    "....OKYYYYYYKO..",
    "....OKYKYKYKKO..",
    ".....KYYYYYYK...",
    "......KKKKKK....",
    "....KKGGGGGGKK..",
    "...KGGGGGGGGGGK.",
    "...KGGKPPPPKGGK.",
    "...KGGKPOOPKGGK.",
    "....KKKPPPPKKK..",
    "......KK..KK....",
    ".....KKK..KKK...",
    "................",
    "................",
    "................",
  ],
};

const PALETTE: Record<string, string> = {
  K: "#171713",
  P: "#F7F5EF",
  Y: "#F0E8C9",
  G: "#B8C6A5",
  O: "#FF4B1F",
  D: "#2B2B25",
};

interface PixelBuilderSpriteProps {
  pose?: BuilderPose;
  interactive?: boolean;
  className?: string;
}

export function PixelBuilderSprite({
  pose = "workstation",
  interactive = true,
  className,
}: PixelBuilderSpriteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resolved, setResolved] = useState(!interactive);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const animRef = useRef<number | null>(null);
  const resolutionRef = useRef<number>(interactive ? 0 : 1);

  const sprite =
    pose === "workstation" ? WORKSTATION_SPRITE : POSE_SPRITES[pose];
  const cols = pose === "workstation" ? 32 : 16;
  const rows = pose === "workstation" ? 24 : 16;
  const logicalW = pose === "workstation" ? 320 : 160;
  const logicalH = pose === "workstation" ? 240 : 160;

  const drawFrame = useCallback(
    (progress: number, cursor: { x: number; y: number } | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);

      const blockStep = progress > 0.65 ? 1 : progress > 0.3 ? 2 : 3;
      const cellW = width / cols;
      const cellH = height / rows;

      for (let r = 0; r < rows; r += blockStep) {
        for (let c = 0; c < cols; c += blockStep) {
          let char = sprite[r]?.[c] ?? ".";
          if (blockStep > 1 && char === ".") {
            outer: for (let br = 0; br < blockStep; br++) {
              for (let bc = 0; bc < blockStep; bc++) {
                const candidate = sprite[r + br]?.[c + bc];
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

      if (cursor) {
        const snapX = Math.floor(cursor.x / cellW) * cellW;
        const snapY = Math.floor(cursor.y / cellH) * cellH;
        ctx.fillStyle = "#FF4B1F";
        ctx.fillRect(snapX, snapY, cellW, cellH);
      }
    },
    [sprite, cols, rows]
  );

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced || !interactive) {
      resolutionRef.current = 1;
      drawFrame(1, null);
      return;
    }

    const target = resolved ? 1 : 0.18;

    const step = () => {
      const current = resolutionRef.current;
      const next = current + (target - current) * 0.18;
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
  }, [resolved, pointerPos, drawFrame, interactive]);

  useEffect(() => {
    drawFrame(prefersReducedMotion() || !interactive ? 1 : 0.18, null);
  }, [drawFrame, interactive]);

  if (!interactive) {
    return (
      <div className={className}>
        <canvas
          ref={canvasRef}
          width={logicalW}
          height={logicalH}
          className="block h-auto w-full"
          aria-label={`Pixel-art builder character in ${pose} pose`}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setResolved((prev) => !prev)}
        onMouseEnter={() => setResolved(true)}
        onMouseLeave={() => {
          setResolved(false);
          setPointerPos(null);
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const scaleX = logicalW / rect.width;
          const scaleY = logicalH / rect.height;
          setPointerPos({
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
          });
        }}
        aria-label={`Interactive pixel-art builder character (${pose}) — hover or tap to toggle pixel resolution`}
        className="group relative block w-full cursor-crosshair bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-signal"
      >
        <canvas
          ref={canvasRef}
          width={logicalW}
          height={logicalH}
          className="block h-auto w-full"
        />
        <span className="mt-1 inline-flex items-center gap-2 font-hand text-lg text-ink/70 transition-colors group-hover:text-signal">
          <span>
            {resolved ? "crisp 1:1 — tap to dither" : "hover or tap to focus →"}
          </span>
        </span>
      </button>
    </div>
  );
}
