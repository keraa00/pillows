# Kerim Pillows

A frontend-only demo store for hotel-style pillows. There's no backend and no real payments: products, reviews and the bag all live in the browser (the bag persists in `localStorage`).

Built with Vite, React 19, TypeScript, Tailwind CSS 4, React Router, Zustand and Motion.

## Scripts

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the dev server                                |
| `npm run build`     | Typecheck and build to `build/`                     |
| `npm run preview`   | Serve the production build locally                  |
| `npm test`          | Run the Vitest suite (pricing, finder, search, bag) |
| `npm run typecheck` | Run TypeScript only                                 |
| `npm run lint`      | Run ESLint (including jsx-a11y)                     |
| `npm run format`    | Format with Prettier                                |

Requires Node 22.12 or newer.

## Before launch

- **Contact details:** `phone` and `email` in `src/config/site.ts` are empty, so they're hidden everywhere. Fill them in and they appear in the footer, the mobile menu and on the Help page. The same file holds the promo copy, the "Veteran-owned business" line and the "20,000 five-star reviews" claim (set either to `null` to hide it).
- **Prices:** Standard prices come from the brief; the Queen and King differences in `src/data/products.ts` are placeholders.
- **Photos:** every raster image is declared once in `src/assets/images.ts`. Replace a source file in `src/assets/img/` and the build regenerates AVIF and WebP at the right widths. Two products currently share a photo.
- **Copy:** product details, care notes, the About story and Help answers are written to sound plausible, not checked facts. Review them.

## How it's put together

```
src/
  app/          routes, layout, scroll handling, lazy-page preloading
  components/   ui/ (design-system pieces), layout/, bag/, concierge/, menu/, product/, search/, icons/
  pages/        one file per route; home/ holds the home sections
  data/         products, reviews, categories (typed mock data)
  lib/          pricing, finder, search, menu sorting, formatting (pure, unit-tested)
  store/        bag (persisted) and UI state (overlays, toasts)
  styles/       Tailwind theme tokens and base styles
```

- **Design tokens** live in `src/styles/index.css` (`@theme`). Components use the generated utilities (`bg-navy`, `text-brass-ink`, `rounded-arch`…), never raw colours.
- **Multi-buy:** 2+ of the same pillow (sizes count together) saves 5%, 4+ saves 10%, worked out per pillow in integer cents (`src/lib/pricing.ts`).
- **Finder:** answers map to a pillow in `src/lib/finder.ts`; "down alternative" always wins. Results are shareable: `/finder?p=side&t=warm&f=down`.

## Performance notes

- Images are processed at build time by `vite-imagetools`; only the photo that's the page's largest element loads eagerly.
- Pages other than home and shop are split into their own chunks. `index.html` carries a small route → chunk map so a deep link downloads its page code in parallel with the main bundle.
- Motion's layout features (~37 KB gzipped) load after the first paint.
- Fonts are self-hosted, the two used above the fold are preloaded, and the fallback fonts are metric-matched so the swap doesn't move text.

## Deploying

The site is hosted on Vercel, and every push to `main` deploys it. `vercel.json` sets everything, so the dashboard needs no build settings:

- Build with `npm run build` and publish the `build/` folder.
- Send every path that isn't a file to `index.html`, so deep links like `/shop/side` load.
- Cache hashed files in `/assets/` for a year.

Vercel picks the Node version from `engines` in `package.json` (22.12 or newer).

The link-preview tags in `index.html` (`og:url`, `og:image`) need the full site address. The build fills it in from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, so a custom domain is used automatically once you add one.
