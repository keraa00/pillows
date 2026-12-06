import { getProduct } from "../data/products";
import { PRODUCT_PHOTO_SIZES } from "../lib/image-sizes";

/**
 * On a product page the main photo is the LCP element. Start fetching it as soon
 * as the main bundle runs, in parallel with the page's own chunk.
 */
export function preloadProductPhoto(pathname: string) {
  const slug = /^\/product\/([^/]+)/.exec(pathname)?.[1];
  const photo = getProduct(slug)?.images[0].image;
  const srcset = photo?.sources.avif;
  if (!srcset) return;
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.type = "image/avif";
  link.setAttribute("imagesrcset", srcset);
  link.setAttribute("imagesizes", PRODUCT_PHOTO_SIZES);
  link.setAttribute("fetchpriority", "high");
  document.head.append(link);
}
