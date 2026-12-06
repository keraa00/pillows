// Every raster image the site shows, processed at build time by vite-imagetools
// into AVIF + WebP at the widths the layout uses (never upscaled past the source).
// To swap in real photography, replace the source file and keep the import.

export type ImageAsset = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

// Product shots, square crops.
import pillowOnRunner from "./img/pillow1.png?w=120;240;360;480&aspect=1:1&format=avif;webp&as=picture";
import pillowsStacked from "./img/pillow3.jpg?w=120;240;360;480;720;960&aspect=1:1&format=avif;webp&as=picture";
import pillowOnSofa from "./img/pillow4.jpg?w=120;240;360;480;720;960&aspect=1:1&format=avif;webp&as=picture";
import pillowStudio from "./img/hotel1.png?w=120;240;360;480;720;960&aspect=1:1&format=avif;webp&as=picture";
import pillowsOnBed from "./img/landing.png?w=120;240;360;480;600&aspect=1:1&position=left&format=avif;webp&as=picture";

// Lifestyle shots for product galleries, square crops.
import sleeperOnSide from "./img/landing.png?w=240;360;480;600&aspect=1:1&position=right&format=avif;webp&as=picture";
import sleeperHugging from "./img/example.jpg?w=240;360;480;720;960&aspect=1:1&format=avif;webp&as=picture";
import morningStretch from "./img/AdobeStock_129081408@2x.png?w=240;360;480;720;960&aspect=1:1&format=avif;webp&as=picture";

// Category tiles, 4:5 portrait crops.
import categoryPillows from "./img/finder1.png?w=240;320;400&aspect=4:5&format=avif;webp&as=picture";
import categorySheets from "./img/finder2.png?w=240;320;450&aspect=4:5&format=avif;webp&as=picture";
import categoryComforters from "./img/example.jpg?w=320;480;640;800&aspect=4:5&format=avif;webp&as=picture";

// Wide banner for the About page.
import bedroomWide from "./img/landing.png?w=480;768;1024;1440&format=avif;webp&as=picture";

export const images = {
  pillowOnRunner,
  pillowsStacked,
  pillowOnSofa,
  pillowStudio,
  pillowsOnBed,
  sleeperOnSide,
  sleeperHugging,
  morningStretch,
  categoryPillows,
  categorySheets,
  categoryComforters,
  bedroomWide,
} satisfies Record<string, ImageAsset>;
