import { useEffect } from "react";
import { useLocation } from "react-router";
import { site } from "../config/site";

function upsert(
  selector: string,
  create: () => HTMLElement,
  attribute: string,
  value: string,
) {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.append(element);
  }
  element.setAttribute(attribute, value);
}

type Meta = {
  title?: string;
  description?: string;
  /** Keeps the page out of search results (the 404 page, which is served as 200). */
  noindex?: boolean;
};

/** Per-route <title>, meta description, canonical URL and robots. */
export function usePageMeta({
  title,
  description,
  noindex = false,
}: Meta = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title
      ? `${title} | ${site.name}`
      : `${site.name} | ${site.tagline}`;
    upsert(
      'meta[name="description"]',
      () =>
        Object.assign(document.createElement("meta"), { name: "description" }),
      "content",
      description ?? site.description,
    );
    upsert(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      "href",
      site.url + pathname,
    );
    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex)
      upsert(
        'meta[name="robots"]',
        () => Object.assign(document.createElement("meta"), { name: "robots" }),
        "content",
        "noindex",
      );
    else robots?.remove();
  }, [title, description, noindex, pathname]);
}
