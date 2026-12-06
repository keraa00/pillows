import { useCountUp } from "../../hooks/useCountUp";
import { formatPrice } from "../../lib/format";
import { cn } from "../../lib/cn";

/**
 * Counts up (or down) to the new price when the size changes. Screen readers
 * get the final price once, through a polite live region.
 */
export default function AnimatedPrice({
  cents,
  className,
}: {
  cents: number;
  className?: string;
}) {
  const shown = useCountUp(cents);
  return (
    <p className={cn("tabular-nums", className)}>
      <span aria-hidden="true">{formatPrice(shown)}</span>
      <span className="sr-only" aria-live="polite">
        {formatPrice(cents)}
      </span>
    </p>
  );
}
