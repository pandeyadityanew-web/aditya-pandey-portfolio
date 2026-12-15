import { cn } from "@/lib/utils/cn";

interface SketchArrowProps {
  className?: string;
}

/**
 * Restrained hand-drawn architectural annotation arrow,
 * bridging the Control Room aesthetic with subtle sketchbook craft.
 */
export function SketchArrow({ className }: SketchArrowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 84 44"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M4 34C22 33 44 27 72 10"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <path
        d="M64 8.5L74.5 8.5L70.5 18.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn architectural corner bracket / calibration mark.
 */
export function SketchBracket({ className }: SketchArrowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M3 15C3.2 8.5 3.1 4.2 3.5 3.4C4.5 3 10 3.2 16 3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="3.5" cy="3.5" r="1.75" fill="#FF4B1F" />
    </svg>
  );
}

/**
 * Hand-drawn schematic node diagram for the Hero console margin.
 */
export function SketchSchematic({ className }: SketchArrowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 120"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Subtle architectural grid lines */}
      <path
        d="M12 24H208M12 96H208M48 10V110M172 10V110"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="0.75"
        strokeDasharray="3 4"
      />
      {/* Hand-drawn signal path */}
      <path
        d="M28 74C54 74 62 42 96 42C128 42 134 78 164 78C178 78 186 64 194 52"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Nodes */}
      <circle cx="28" cy="74" r="3.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="96" cy="42" r="4" fill="#FF4B1F" />
      <circle cx="164" cy="78" r="3.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M188 53L195 50L193 58"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
