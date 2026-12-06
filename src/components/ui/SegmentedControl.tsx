import { m } from "motion/react";
import { Link } from "react-router";
import { cn } from "../../lib/cn";
import { ease } from "../../lib/motion";

type Option<T extends string> = { value: T; label: string; href?: string };

type Props<T extends string> = {
  label: string;
  options: Option<T>[];
  value: T;
  /** Shared-layout id for the sliding background; unique per control on a page. */
  layoutId: string;
  onChange?: (value: T) => void;
  className?: string;
};

const item =
  "relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-base font-medium whitespace-nowrap transition-colors sm:px-5";

/**
 * Pill segmented control. With `href`s it renders as navigation links
 * (filters that change the URL); otherwise as toggle buttons.
 */
export default function SegmentedControl<T extends string>({
  label,
  options,
  value,
  layoutId,
  onChange,
  className,
}: Props<T>) {
  const asLinks = options.every((option) => option.href);

  const content = (option: Option<T>, active: boolean) => (
    <>
      {active && (
        <m.span
          layoutId={layoutId}
          className="absolute inset-0 rounded-full bg-navy"
          transition={{ duration: 0.35, ease }}
        />
      )}
      <span className={cn("relative", active ? "text-linen" : "text-navy")}>
        {option.label}
      </span>
    </>
  );

  const shell = cn(
    "inline-flex rounded-full border border-line bg-white p-1",
    className,
  );

  if (asLinks) {
    return (
      <nav aria-label={label}>
        <ul className={shell}>
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={option.value}>
                <Link
                  to={option.href!}
                  state={{ keepScroll: true }}
                  aria-current={active ? "page" : undefined}
                  className={cn(item, !active && "hover:bg-stone")}
                >
                  {content(option, active)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <div role="group" aria-label={label} className={shell}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange?.(option.value)}
            className={cn(item, !active && "hover:bg-stone")}
          >
            {content(option, active)}
          </button>
        );
      })}
    </div>
  );
}
