import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { duration, ease } from "../../lib/motion";
import { useUI, type Toast } from "../../store/ui";

const VISIBLE_MS = 2600;

/** Always-mounted polite live region, so screen readers hear each new toast. */
export default function ToastRegion() {
  const toast = useUI((state) => state.toast);
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 sm:bottom-6 sm:justify-end sm:px-6"
    >
      <AnimatePresence mode="wait">
        {toast && <ToastCard key={toast.id} toast={toast} />}
      </AnimatePresence>
    </div>,
    document.body,
  );
}

function ToastCard({ toast }: { toast: Toast }) {
  const dismiss = useUI((state) => state.dismissToast);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => dismiss(toast.id), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [paused, toast.id, dismiss]);

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: duration.base, ease }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto flex min-h-14 items-center gap-4 rounded-full surface-navy py-1.5 pr-1.5 pl-6 shadow-panel"
    >
      <p className="text-base">{toast.message}</p>
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action?.onAction();
            dismiss(toast.id);
          }}
          className="min-h-11 cursor-pointer rounded-full bg-brass px-5 font-medium text-navy transition hover:bg-linen active:scale-[0.97]"
        >
          {toast.action.label}
        </button>
      )}
    </m.div>
  );
}
