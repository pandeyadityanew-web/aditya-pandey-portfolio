import { cn } from "@/lib/utils/cn";

interface SignalDotProps {
  live?: boolean;
  size?: "xs" | "sm" | "md";
  className?: string;
}

export function SignalDot({
  live = false,
  size = "sm",
  className,
}: SignalDotProps) {
  const sizeClasses = {
    xs: "h-1.5 w-1.5",
    sm: "h-2 w-2",
    md: "h-2.5 w-2.5",
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block shrink-0 rounded-full bg-signal",
        sizeClasses[size],
        live && "signal-dot-live",
        className
      )}
    />
  );
}
