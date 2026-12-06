import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

// Scroll positions by history entry, so back/forward returns to where you were.
const positions = new Map<string, number>();

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scrolls to #id, waiting (up to 5s) for it to appear: lazy pages render their
 * content after the route changes. Returns a cleanup function.
 */
function scrollToId(id: string, behavior: ScrollBehavior) {
  const scroll = () => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior });
    return Boolean(target);
  };
  if (scroll()) return () => {};
  const observer = new MutationObserver(() => {
    if (scroll()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  const timer = window.setTimeout(() => observer.disconnect(), 5000);
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
  };
}

/**
 * Replaces the data router's <ScrollRestoration>. New pages start at the top
 * (or at their #hash); back/forward restores the previous position; query-only
 * changes (sorting) and links with `state.keepScroll` (filters) stay put.
 */
export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef(location.pathname);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const save = () => positions.set(location.key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location.key]);

  useLayoutEffect(() => {
    const samePage = lastPathname.current === location.pathname;
    lastPathname.current = location.pathname;

    if (navigationType === "POP") {
      const saved = positions.get(location.key);
      if (saved !== undefined)
        window.scrollTo({ top: saved, behavior: "instant" });
      else if (location.hash)
        return scrollToId(
          decodeURIComponent(location.hash.slice(1)),
          "instant",
        );
      return;
    }

    const keepScroll = (location.state as { keepScroll?: boolean } | null)
      ?.keepScroll;
    if (keepScroll || (samePage && !location.hash)) return;

    if (location.hash) {
      // Glide to anchors on the same page; jump when arriving from elsewhere.
      const behavior =
        samePage && !prefersReducedMotion() ? "smooth" : "instant";
      return scrollToId(decodeURIComponent(location.hash.slice(1)), behavior);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location, navigationType]);

  return null;
}
