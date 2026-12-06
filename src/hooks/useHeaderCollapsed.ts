import { useEffect, useState } from "react";

/** True while the visitor scrolls down the page; false again as soon as they scroll up. */
export function useHeaderCollapsed(threshold = 120) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < threshold) {
        setCollapsed(false);
        lastY = y;
      } else if (Math.abs(delta) > 6) {
        setCollapsed(delta > 0);
        lastY = y;
      }
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return collapsed;
}
