import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BadgeTone = "outline" | "navy";

type Props = { children: ReactNode; tone?: BadgeTone; className?: string };

export default function Badge({
  children,
  tone = "outline",
  className,
}: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-0.5 text-sm font-medium whitespace-nowrap",
        tone === "outline"
          ? "border border-brass-ink/60 bg-white text-brass-ink"
          : "bg-navy text-brass",
        className,
      )}
    >
      {children}
    </span>
  );
}
