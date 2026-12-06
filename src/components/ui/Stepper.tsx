import { cn } from "../../lib/cn";
import { MinusIcon, PlusIcon } from "../icons";

type Props = {
  value: number;
  onChange: (value: number) => void;
  /** Lower-case noun phrase, e.g. "quantity" or "quantity of Classic Firm Down". */
  label: string;
  min?: number;
  max?: number;
  className?: string;
};

const button =
  "inline-grid size-11 cursor-pointer place-items-center rounded-full text-navy transition hover:bg-stone active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";

export default function Stepper({
  value,
  onChange,
  label,
  min = 1,
  max = 10,
  className,
}: Props) {
  return (
    <div
      role="group"
      aria-label={label.charAt(0).toUpperCase() + label.slice(1)}
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={button}
      >
        <MinusIcon width={18} height={18} />
      </button>
      <output
        aria-live="polite"
        className="w-7 text-center font-medium text-navy tabular-nums"
      >
        {value}
      </output>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={button}
      >
        <PlusIcon width={18} height={18} />
      </button>
    </div>
  );
}
