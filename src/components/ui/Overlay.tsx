import { AnimatePresence, m } from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useModal } from "../../hooks/useModal";
import { cn } from "../../lib/cn";
import { duration, ease } from "../../lib/motion";

type Side = "left" | "right" | "top";

const panelPosition: Record<Side, string> = {
  right: "inset-y-0 right-0 w-full max-w-md",
  left: "inset-y-0 left-0 w-full max-w-sm",
  top: "inset-x-0 top-0 mx-auto max-h-[100dvh] w-full max-w-2xl sm:top-16 sm:max-h-[calc(100dvh-8rem)] sm:w-[calc(100%-2rem)] sm:rounded-card",
};

const panelMotion = {
  right: { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } },
  left: { initial: { x: "-100%" }, animate: { x: 0 }, exit: { x: "-100%" } },
  top: {
    initial: { y: -24, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -24, opacity: 0 },
  },
};

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  side: Side;
  children: ReactNode;
  id?: string;
  className?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusTo?: () => HTMLElement | null;
};

/** Shared modal shell for the bag drawer, mobile nav sheet and search. */
export default function Overlay({
  open,
  onClose,
  labelledBy,
  side,
  children,
  id,
  className,
  initialFocusRef,
  returnFocusTo,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModal({
    open,
    onClose,
    containerRef: panelRef,
    initialFocusRef,
    returnFocusTo,
  });

  return createPortal(
    <AnimatePresence>
      {open && (
        <div key="overlay" className="fixed inset-0 z-50">
          {/* Clicking the backdrop closes the dialog; Escape does the same from the keyboard. */}
          <m.div
            className="absolute inset-0 bg-navy/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease }}
            onClick={onClose}
          />
          <m.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={cn(
              "absolute flex flex-col overflow-hidden bg-linen shadow-panel outline-none",
              panelPosition[side],
              className,
            )}
            {...panelMotion[side]}
            transition={{
              duration: side === "top" ? duration.base : 0.4,
              ease,
            }}
          >
            {children}
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
