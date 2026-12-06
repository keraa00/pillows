/** Resolves just after the next frame has been painted. */
export function afterNextPaint() {
  return new Promise<void>((resolve) =>
    requestAnimationFrame(() => setTimeout(resolve, 0)),
  );
}

/**
 * Runs `callback` once the page has loaded, painted and gone idle, so
 * nice-to-have work never competes with what's on screen.
 */
export function whenIdle(callback: () => void) {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) =>
          window.addEventListener("load", () => resolve(), { once: true }),
        );
  void loaded.then(afterNextPaint).then(() => {
    if (typeof window.requestIdleCallback === "function")
      window.requestIdleCallback(callback);
    else window.setTimeout(callback, 1000);
  });
}
