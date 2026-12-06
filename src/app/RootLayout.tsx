import { LazyMotion, MotionConfig } from "motion/react";
import { lazy, Suspense, useEffect } from "react";
import { Outlet } from "react-router";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import SkipLink from "../components/ui/SkipLink";
import ToastRegion from "../components/ui/ToastRegion";
import { loadMotionFeatures, transition } from "../lib/motion";
import { whenIdle } from "../lib/schedule";
import { useUI } from "../store/ui";
import { pages } from "./pages";
import ScrollManager from "./ScrollManager";

// Overlays load on first open (and are prefetched once the page is idle).
const BagDrawer = lazy(() => import("../components/bag/BagDrawer"));
const MobileNav = lazy(() => import("../components/layout/MobileNav"));
const SearchOverlay = lazy(() => import("../components/search/SearchOverlay"));

function prefetch() {
  void import("../components/bag/BagDrawer");
  void import("../components/layout/MobileNav");
  void import("../components/search/SearchOverlay");
  void pages.product.preload();
  void pages.finder.preload();
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export default function RootLayout() {
  const seen = useUI((state) => state.seen);
  const open = useUI((state) => state.open);

  useEffect(() => whenIdle(prefetch), []);

  // "/" opens search from anywhere, unless you're typing.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey)
        return;
      if (isTyping(event.target) || useUI.getState().overlay) return;
      event.preventDefault();
      open("search");
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      <LazyMotion features={loadMotionFeatures} strict>
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {/* Holds the footer below the fold while a page chunk loads. */}
          <Suspense fallback={<div className="min-h-screen" />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <Suspense fallback={null}>
          {seen.bag && <BagDrawer />}
          {seen.nav && <MobileNav />}
          {seen.search && <SearchOverlay />}
        </Suspense>
        <ToastRegion />
        <ScrollManager />
      </LazyMotion>
    </MotionConfig>
  );
}
