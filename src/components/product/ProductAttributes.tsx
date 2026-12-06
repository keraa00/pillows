import { firmnessLabels, loftLabel, type Firmness } from "../../data/products";
import { cn } from "../../lib/cn";

type DotsProps = { value: Firmness; showLabel?: boolean; className?: string };

/** Four dots, filled up to the firmness, with the word underneath. */
export function FirmnessDots({
  value,
  showLabel = true,
  className,
}: DotsProps) {
  return (
    <span className={cn("inline-flex flex-col gap-1", className)}>
      <span
        role="img"
        aria-label={`Firmness ${value} of 4: ${firmnessLabels[value].toLowerCase()}`}
        className="inline-flex gap-1.5"
      >
        {[1, 2, 3, 4].map((dot) => (
          <span
            key={dot}
            className={cn(
              "size-2.5 rounded-full",
              dot <= value ? "bg-navy" : "ring-1 ring-muted/60 ring-inset",
            )}
          />
        ))}
      </span>
      {showLabel && (
        <span aria-hidden="true" className="text-sm text-muted">
          {firmnessLabels[value]}
        </span>
      )}
    </span>
  );
}

type LoftProps = { value: number; showLabel?: boolean; className?: string };

/** A short bar filled to the loft (0–100). */
export function LoftBar({ value, showLabel = true, className }: LoftProps) {
  return (
    <span className={cn("inline-flex flex-col gap-1", className)}>
      <span
        role="img"
        aria-label={`Loft ${value} out of 100: ${loftLabel(value).toLowerCase()}`}
        className="block h-1.5 w-24 overflow-hidden rounded-full bg-line"
      >
        <span
          className="block h-full rounded-full bg-navy"
          style={{ width: `${value}%` }}
        />
      </span>
      {showLabel && (
        <span aria-hidden="true" className="text-sm text-muted">
          {loftLabel(value)}
        </span>
      )}
    </span>
  );
}
