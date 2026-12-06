import { afterNextPaint } from "./schedule";

// Motion answers what the user did. One easing, durations between 200 and 450ms.
export const ease = [0.2, 0.8, 0.2, 1] as const;

export const duration = {
  fast: 0.2,
  base: 0.3,
  slow: 0.45,
} as const;

export const transition = { duration: duration.base, ease };

// Layout and drag features load after the first paint, so they never compete
// with the page's largest image or text for bandwidth.
export const loadMotionFeatures = () =>
  afterNextPaint()
    .then(() => import("../app/motion-features"))
    .then((module) => module.default);
