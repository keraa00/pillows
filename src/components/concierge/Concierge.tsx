import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  FINDER_STEPS,
  isComplete,
  recommend,
  type FinderAnswers,
  type StepKey,
} from "../../lib/finder";
import { cn } from "../../lib/cn";
import { ease } from "../../lib/motion";
import { ArrowLeftIcon } from "../icons";
import ConciergeResult from "./ConciergeResult";
import ConciergeStep from "./ConciergeStep";

type Props = {
  /** "panel" sits in the home hero; "page" is the full-screen /finder. */
  variant: "panel" | "page";
  initialAnswers?: FinderAnswers;
  onAnswersChange?: (answers: FinderAnswers) => void;
};

const RESULT = FINDER_STEPS.length;

function firstOpenStep(answers: FinderAnswers) {
  const index = FINDER_STEPS.findIndex((step) => !answers[step.key]);
  return index === -1 ? RESULT : index;
}

// Steps slide in from the side you're heading towards.
const slide = {
  enter: (direction: number) => ({ x: direction * 56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -56, opacity: 0 }),
};

/**
 * The pillow concierge: three questions, each answered with one click (or
 * arrow keys + Enter), then a recommendation with three reasons.
 */
export default function Concierge({
  variant,
  initialAnswers = {},
  onAnswersChange,
}: Props) {
  const [answers, setAnswers] = useState<FinderAnswers>(initialAnswers);
  const [step, setStep] = useState(() => firstOpenStep(initialAnswers));
  const [direction, setDirection] = useState(1);
  const stepContainer = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  // After a step change made by the visitor, put focus on the new step.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    stepContainer.current
      ?.querySelector<HTMLElement>("[data-autofocus]")
      ?.focus({ preventScroll: true });
  }, [step]);

  function go(to: number, towards: 1 | -1) {
    moveFocus.current = true;
    setDirection(towards);
    setStep(to);
  }

  function choose(key: StepKey, value: string) {
    const next = { ...answers, [key]: value } as FinderAnswers;
    setAnswers(next);
    onAnswersChange?.(next);
    go(step + 1, 1);
  }

  function startOver() {
    setAnswers({});
    onAnswersChange?.({});
    go(0, -1);
  }

  const headingLevel = variant === "page" ? 2 : 3;
  const current = FINDER_STEPS[step];

  return (
    <div>
      <div className="flex min-h-11 items-center justify-between gap-4">
        <ProgressBars step={step} />
        {step > 0 && (
          <button
            type="button"
            onClick={() => go(step - 1, -1)}
            className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-2 text-base text-linen/85 transition hover:text-linen"
          >
            <ArrowLeftIcon width={18} height={18} />
            Back a step
          </button>
        )}
      </div>

      <div className="relative mt-5">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <m.div
            key={step}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease }}
          >
            <div ref={stepContainer}>
              {current ? (
                <ConciergeStep
                  index={step}
                  step={current}
                  value={answers[current.key]}
                  onChoose={(value) => choose(current.key, value)}
                  headingLevel={headingLevel}
                  variant={variant}
                />
              ) : isComplete(answers) ? (
                <ConciergeResult
                  answers={answers}
                  product={recommend(answers)}
                  onStartOver={startOver}
                  headingLevel={headingLevel}
                  variant={variant}
                />
              ) : null}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProgressBars({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {FINDER_STEPS.map((_, index) => (
        <m.span
          key={index}
          layout
          transition={{ duration: 0.35, ease }}
          className={cn(
            "block h-1.5 rounded-full",
            index <= step ? "bg-brass" : "bg-linen/25",
            index === step ? "w-10" : "w-4",
          )}
        />
      ))}
    </div>
  );
}
