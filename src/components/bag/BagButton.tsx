import { useEffect, useRef } from "react";
import { pluralize } from "../../lib/format";
import { selectCount, useBag } from "../../store/bag";
import { useUI } from "../../store/ui";
import { BagIcon } from "../icons";

/** Header bag button. The count pops briefly whenever it changes (not on page load). */
export default function BagButton() {
  const count = useBag(selectCount);
  const open = useUI((state) => state.open);
  const badge = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      useBag.subscribe((state, previous) => {
        if (selectCount(state) === selectCount(previous)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        requestAnimationFrame(() =>
          badge.current?.animate(
            [{ scale: 1 }, { scale: 1.35 }, { scale: 1 }],
            {
              duration: 400,
              easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            },
          ),
        );
      }),
    [],
  );

  return (
    <button
      id="bag-button"
      type="button"
      onClick={() => open("bag")}
      aria-label={count ? `Bag, ${pluralize(count, "item")}` : "Bag, empty"}
      className="relative inline-grid size-11 cursor-pointer place-items-center rounded-full text-navy transition hover:bg-stone active:scale-95"
    >
      <BagIcon />
      {count > 0 && (
        <span
          ref={badge}
          aria-hidden="true"
          className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-navy px-1 text-xs font-semibold text-linen tabular-nums"
        >
          {count}
        </span>
      )}
    </button>
  );
}
