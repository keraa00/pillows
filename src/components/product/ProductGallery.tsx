import { useRef, useState } from "react";
import { tileClass, type Product } from "../../data/products";
import { cn } from "../../lib/cn";
import { PRODUCT_PHOTO_SIZES } from "../../lib/image-sizes";
import ResponsiveImage from "../ui/ResponsiveImage";

type Props = {
  product: Product;
  /** Hold back the other photos until the first one is on screen. */
  deferRest: boolean;
  onFirstPhotoLoad: () => void;
};

/**
 * Swipeable image strip (native scroll snap) with thumbnails. The first image
 * is the page's LCP element, so it loads eagerly at high priority and the
 * others wait for it.
 */
export default function ProductGallery({
  product,
  deferRest,
  onFirstPhotoLoad,
}: Props) {
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = product.images.length;

  function onScroll() {
    const element = strip.current;
    if (!element) return;
    setActive(Math.round(element.scrollLeft / element.clientWidth));
  }

  function show(index: number) {
    const element = strip.current;
    if (!element) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    element.scrollTo({
      left: index * element.clientWidth,
      behavior: reduce ? "instant" : "smooth",
    });
    setActive(index);
  }

  return (
    <div>
      {/* Focusable so the strip can be scrolled with arrow keys. */}
      <div
        ref={strip}
        onScroll={onScroll}
        role="region"
        aria-label={`${product.name} photos, ${active + 1} of ${count}`}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={cn(
          "no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card",
          tileClass[product.tile],
        )}
      >
        {product.images.map((shot, index) => (
          <div key={index} className="w-full shrink-0 snap-start">
            {index > 0 && deferRest ? (
              <div className="aspect-square" />
            ) : (
              <ResponsiveImage
                image={shot.image}
                alt={shot.alt}
                sizes={PRODUCT_PHOTO_SIZES}
                priority={index === 0}
                onLoad={index === 0 ? onFirstPhotoLoad : undefined}
                onError={index === 0 ? onFirstPhotoLoad : undefined}
                imgClassName={cn(
                  "aspect-square object-cover",
                  index === 0 && "mix-blend-multiply",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <ul className="mt-4 flex gap-3" aria-label="Choose a photo">
        {product.images.map((shot, index) => (
          <li key={index}>
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={`Show photo ${index + 1} of ${count}: ${shot.alt}`}
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "block w-16 cursor-pointer overflow-hidden rounded-xl ring-offset-2 ring-offset-linen transition sm:w-20",
                tileClass[product.tile],
                index === active
                  ? "ring-2 ring-navy"
                  : "opacity-75 hover:opacity-100",
              )}
            >
              {index > 0 && deferRest ? (
                <div className="aspect-square" />
              ) : (
                <ResponsiveImage
                  image={shot.image}
                  alt=""
                  sizes="80px"
                  imgClassName={cn(
                    "aspect-square object-cover",
                    index === 0 && "mix-blend-multiply",
                  )}
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
