import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { FinderStep } from "../../lib/finder";
import { cn } from "../../lib/cn";
import {
  BackSleeper,
  ChangingSleeper,
  SideSleeper,
  StomachSleeper,
} from "../icons/SleepPositions";

const drawings: Record<string, typeof BackSleeper> = {
  back: BackSleeper,
  side: SideSleeper,
  stomach: StomachSleeper,
  mixed: ChangingSleeper,
};

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

type Props = {
  index: number;
  step: FinderStep;
  value: string | undefined;
  onChoose: (value: string) => void;
  headingLevel: 2 | 3;
  variant: "panel" | "page";
};

/**
 * One question. Options are a roving-tabindex group: Tab enters once,
 * arrow keys move between options, Enter or Space picks.
 */
export default function ConciergeStep({
  index,
  step,
  value,
  onChoose,
  headingLevel,
  variant,
}: Props) {
  const questionId = useId();
  const options = step.options as readonly { value: string; label: string }[];
  const selected = options.findIndex((option) => option.value === value);
  const [active, setActive] = useState(selected === -1 ? 0 : selected);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const withDrawings = step.key === "p";

  function onKeyDown(event: KeyboardEvent) {
    let next: number | undefined;
    if (event.key in KEY_STEPS)
      next = (active + KEY_STEPS[event.key]! + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <>
      <p className="text-base text-brass">Question {index + 1} of 3</p>
      <Heading
        id={questionId}
        className={cn(
          "mt-1 leading-[1.05] text-linen",
          variant === "page"
            ? "text-[2.5rem] sm:text-[3rem]"
            : "text-[2.125rem] sm:text-[2.5rem]",
        )}
      >
        {step.question}
      </Heading>
      <div
        role="group"
        aria-labelledby={questionId}
        className={cn(
          "mt-6 grid gap-3",
          withDrawings ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {options.map((option, i) => {
          const Drawing = drawings[option.value];
          return (
            <button
              key={option.value}
              ref={(element) => {
                buttons.current[i] = element;
              }}
              type="button"
              tabIndex={i === active ? 0 : -1}
              aria-pressed={option.value === value}
              data-autofocus={i === active ? "" : undefined}
              onFocus={() => setActive(i)}
              onKeyDown={onKeyDown}
              onClick={() => onChoose(option.value)}
              className={cn(
                "flex min-h-14 cursor-pointer rounded-card border border-linen/25 bg-linen/5 px-4 text-left text-lg text-linen transition duration-200",
                "hover:border-brass hover:bg-linen/10 active:scale-[0.98] aria-pressed:border-brass aria-pressed:bg-brass/15",
                withDrawings
                  ? "flex-col items-start justify-between gap-3 py-4"
                  : "items-center py-3",
              )}
            >
              {withDrawings && Drawing && (
                <Drawing className="h-10 w-16 text-brass" />
              )}
              {option.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
