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

type Meta = { title?: string; description?: string };

/** Per-route <title>, meta description and canonical URL. */
export function usePageMeta({ title, description }: Meta = {}) {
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
      window.location.origin + pathname,
    );
  }, [title, description, pathname]);
}
