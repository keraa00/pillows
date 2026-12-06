/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { imagetools } from "vite-imagetools";

// The config runs in Node; this is the one Node global it reads.
declare const process: { env: Record<string, string | undefined> };

// Link previews need absolute URLs. Vercel sets the production domain at build
// time (your custom domain once you add one); local builds use relative URLs.
function siteUrl(): Plugin {
  const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = domain ? `https://${domain}` : "";
  return {
    name: "kerim:site-url",
    transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", origin),
  };
}

// Preload the two font files used above the fold, so headings render in
// Instrument Serif on first paint instead of swapping in later.
function preloadFonts(patterns: RegExp[]): Plugin {
  return {
    name: "kerim:preload-fonts",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => patterns.some((pattern) => pattern.test(file)))
          .map((file) => ({
            tag: "link",
            attrs: {
              rel: "preload",
              href: `/${file}`,
              as: "font",
              type: "font/woff2",
              crossorigin: true,
            },
            injectTo: "head" as const,
          }));
      },
    },
  };
}

type ChunkInfo = {
  type: string;
  fileName: string;
  isEntry?: boolean;
  facadeModuleId?: string | null;
  imports?: string[];
};

// Route pages are split into their own chunks, which normally start downloading
// only after the main bundle has run. This inlines a tiny route → chunk map so
// a deep link (say /product/…) fetches its page code in parallel instead.
function preloadRouteChunks(routes: Record<string, string>): Plugin {
  return {
    name: "kerim:preload-route-chunks",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        const bundle = (ctx.bundle ?? {}) as unknown as Record<
          string,
          ChunkInfo
        >;
        const chunks = Object.values(bundle).filter(
          (output) => output.type === "chunk",
        );
        const map: Record<string, string[]> = {};
        for (const [prefix, page] of Object.entries(routes)) {
          const chunk = chunks.find((c) =>
            c.facadeModuleId?.endsWith(`/src/pages/${page}.tsx`),
          );
          if (!chunk) continue;
          const files = new Set<string>();
          const visit = (c: ChunkInfo) => {
            if (c.isEntry || files.has(c.fileName)) return;
            files.add(c.fileName);
            for (const name of c.imports ?? [])
              if (bundle[name]) visit(bundle[name]);
          };
          visit(chunk);
          map[prefix] = [...files].map((file) => `/${file}`);
        }
        const script = `(function(m,p){for(var k in m)if(p===k||p.indexOf(k+"/")===0){m[k].forEach(function(h){var l=document.createElement("link");l.rel="modulepreload";l.href=h;document.head.appendChild(l)});break}})(${JSON.stringify(map)},location.pathname)`;
        return [{ tag: "script", children: script, injectTo: "head" as const }];
      },
    },
  };
}

// Unit tests only need the catalog's data, so skip image processing under Vitest.
function stubImagesInTests(): Plugin {
  const stubId = "\0kerim-image-stub";
  return {
    name: "kerim:stub-images",
    enforce: "pre",
    apply: (_config, { mode }) => mode === "test",
    resolveId: (id) => (id.includes("as=picture") ? stubId : undefined),
    load: (id) =>
      id === stubId
        ? "export default { sources: {}, img: { src: '', w: 1, h: 1 } };"
        : undefined,
  };
}

export default defineConfig({
  plugins: [
    stubImagesInTests(),
    react(),
    tailwindcss(),
    imagetools(),
    siteUrl(),
    preloadFonts([
      /instrument-serif-latin-400-normal-[\w-]+\.woff2$/,
      /hanken-grotesk-latin-wght-normal-[\w-]+\.woff2$/,
    ]),
    preloadRouteChunks({
      "/product": "ProductPage",
      "/finder": "FinderPage",
      "/checkout": "CheckoutPage",
      "/about": "AboutPage",
      "/help": "HelpPage",
      "/collections": "CollectionsPage",
      "/journal": "JournalPage",
    }),
  ],
  build: {
    // vercel.json points Vercel at this folder.
    outDir: "build",
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
