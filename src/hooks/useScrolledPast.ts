import { useEffect, useState, type RefObject } from "react";

/** True once the element has scrolled up and out of view (under the fixed header). */
export function useScrolledPast(
  ref: RefObject<HTMLElement | null>,
  headerOffset = 96,
) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry)
          setPast(
            !entry.isIntersecting &&
              entry.boundingClientRect.top < headerOffset,
          );
      },
      { rootMargin: `-${headerOffset}px 0px 0px 0px` },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, headerOffset]);

  return past;
}
