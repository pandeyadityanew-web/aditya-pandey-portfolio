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

const INTERACTIVE_STATES = [
  { label: "Idle", note: "sketching ideas..." },
  { label: "Thinking", note: "still figuring it out" },
  { label: "Building", note: "shipping code" },
  { label: "Testing", note: "checking edge cases" },
  { label: "Focused", note: "locked in" },
] as const;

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
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resolved, setResolved] = useState(!interactive);
  const [stateIdx, setStateIdx] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [inView, setInView] = useState(true);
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

  // Pause animation work when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

      // Cursor-proximity pixel illumination & surrounding pixel particles
      if (cursor) {
        const snapX = Math.floor(cursor.x / cellW) * cellW;
        const snapY = Math.floor(cursor.y / cellH) * cellH;
        ctx.fillStyle = "#FF4B1F";
        ctx.fillRect(snapX, snapY, cellW, cellH);

        ctx.fillStyle = "rgba(255, 75, 31, 0.45)";
        ctx.fillRect(snapX - cellW * 2, snapY - cellH, cellW * 0.7, cellH * 0.7);
        ctx.fillRect(snapX + cellW * 2, snapY + cellH, cellW * 0.7, cellH * 0.7);
      }
    },
    [sprite, cols, rows]
  );

  useEffect(() => {
    if (!inView) return;
    const reduced = prefersReducedMotion();
    if (reduced || !interactive) {
      resolutionRef.current = 1;
      drawFrame(1, null);
      return;
    }

    const target = resolved ? 1 : 0.18;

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
  }, [resolved, pointerPos, drawFrame, interactive, inView]);

  useEffect(() => {
    drawFrame(prefersReducedMotion() || !interactive ? 1 : 0.18, null);
  }, [drawFrame, interactive]);

  if (!interactive) {
    return (
      <div ref={containerRef} className={className}>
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

  const activeState = INTERACTIVE_STATES[stateIdx];
  const easterEggUnlocked = clickCount >= 3;

  const handleInteract = () => {
    setResolved((prev) => !prev);
    setStateIdx((prev) => (prev + 1) % INTERACTIVE_STATES.length);
    setClickCount((prev) => prev + 1);
  };

  return (
    <div ref={containerRef} className={className} data-cursor="BUILD">
      <button
        type="button"
        onClick={handleInteract}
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
        aria-label={`Interactive pixel-art builder (${activeState.label}) — click or tap to cycle state and resolution`}
        className="group relative block w-full cursor-crosshair bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-signal"
      >
        <canvas
          ref={canvasRef}
          width={logicalW}
          height={logicalH}
          className="block h-auto w-full"
        />

        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="font-hand text-lg text-ink/75 transition-colors group-hover:text-signal">
            {activeState.note}
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
            [{activeState.label}]
          </span>
        </div>
      </button>

      {/* Subtle 3-click Easter Egg */}
      {easterEggUnlocked && (
        <p
          aria-live="polite"
          className="mt-2 inline-block bg-pale-yellow px-2.5 py-1 font-hand text-lg text-ink"
        >
          ✦ &ldquo;Still figuring it out. Still building.&rdquo;
        </p>
      )}
    </div>
  );
}
