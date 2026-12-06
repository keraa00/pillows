import { lazy, type ComponentType } from "react";

type PageModule = { default: ComponentType };

/**
 * React.lazy with a `preload()`. Once the module has loaded, the component
 * hands React a synchronous thenable, so it renders without suspending: no
 * fallback flash after a prefetch, and deep links render in a single pass.
 */
function lazyPage(load: () => Promise<PageModule>) {
  let loaded: PageModule | undefined;
  const preload = () =>
    load().then((module) => {
      loaded = module;
      return module;
    });
  const Component = lazy(() =>
    loaded
      ? ({
          then: (resolve: (module: PageModule) => void) => resolve(loaded!),
        } as unknown as Promise<PageModule>)
      : preload(),
  );
  return Object.assign(Component, { preload });
}

// Route-level code splitting: each of these is its own chunk.
export const pages = {
  product: lazyPage(() => import("../pages/ProductPage")),
  finder: lazyPage(() => import("../pages/FinderPage")),
  collections: lazyPage(() => import("../pages/CollectionsPage")),
  journal: lazyPage(() => import("../pages/JournalPage")),
  about: lazyPage(() => import("../pages/AboutPage")),
  help: lazyPage(() => import("../pages/HelpPage")),
  checkout: lazyPage(() => import("../pages/CheckoutPage")),
};

/** Loads the page chunk for a path (if it's a lazy route), e.g. before the first render. */
export function preloadPageFor(pathname: string) {
  const section = pathname.split("/")[1] as keyof typeof pages;
  return Object.hasOwn(pages, section) ? pages[section].preload() : undefined;
}
