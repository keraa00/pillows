import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./styles/index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import AppRoutes from "./app/AppRoutes";
import { preloadPageFor } from "./app/pages";
import { preloadProductPhoto } from "./app/preloadProductPhoto";

const { pathname } = window.location;
preloadProductPhoto(pathname);

function render() {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StrictMode>,
  );
}

// On a deep link to a lazy page, wait for its chunk (already downloading via
// the modulepreload map in index.html) so the first render is the real page.
// Capped, so a slow or failed chunk never holds the page hostage. (A .then,
// not top-level await, which would force the bundler to split the entry.)
const page = preloadPageFor(pathname);
if (page) {
  void Promise.race([
    page.catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]).then(render);
} else {
  render();
}
