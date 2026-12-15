"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface MumbaiClockProps {
  className?: string;
}

function formatMumbaiTime(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function MumbaiClock({ className }: MumbaiClockProps) {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const update = () => setTime(formatMumbaiTime(new Date()));
    update();
    const interval = window.setInterval(update, 15000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-muted tabular-nums",
        className
      )}
      aria-label={`Mumbai local time ${time} IST`}
    >
      <span className="text-ink/55">BOM</span>
      <span className="font-medium text-ink">{time}</span>
      <span>IST</span>
    </span>
  );
}
