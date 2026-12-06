import { useEffect, useEffectEvent, type RefObject } from "react";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function focusablesIn(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) => element.getClientRects().length > 0,
  );
}

type Options = {
  open: boolean;
  onClose: () => void;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Where focus goes when the dialog closes. Defaults to whatever opened it. */
  returnFocusTo?: () => HTMLElement | null;
};

/**
 * Modal behaviour for dialogs portalled outside #root: the page behind turns
 * inert, scrolling locks, Tab stays inside, Escape closes, and focus returns
 * to the opener when the dialog closes.
 */
export function useModal({
  open,
  onClose,
  containerRef,
  initialFocusRef,
  returnFocusTo,
}: Options) {
  const close = useEffectEvent(onClose);
  const returnTarget = useEffectEvent(() => returnFocusTo?.() ?? null);

  useEffect(() => {
    if (!open) return;

    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const root = document.getElementById("root");
    root?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;
      (
        initialFocusRef?.current ??
        focusablesIn(container)[0] ??
        container
      ).focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;
      const items = focusablesIn(container);
      const first = items[0];
      const last = items.at(-1);
      if (!first || !last) {
        event.preventDefault();
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      root?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
      (returnTarget() ?? opener)?.focus();
    };
  }, [open, containerRef, initialFocusRef]);
}
