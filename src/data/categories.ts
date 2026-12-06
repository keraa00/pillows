import { images, type ImageAsset } from "../assets/images";

export type Category = {
  id: string;
  name: string;
  description: string;
  image: ImageAsset;
  alt: string;
  /** Only pillows are on sale; the other collections are still on their way. */
  href: string | null;
};

export const categories: Category[] = [
  {
    id: "pillows",
    name: "Pillows",
    description: "Six pillows, one for every way you sleep.",
    image: images.categoryPillows,
    alt: "A white down pillow on a grey bed runner",
    href: "/shop",
  },
  {
    id: "sheets",
    name: "Sheets and duvet covers",
    description: "Crisp percale and smooth sateen, hotel white.",
    image: images.categorySheets,
    alt: "Someone holding a stack of folded white sheets",
    href: null,
  },
  {
    id: "comforters",
    name: "Comforters",
    description: "Light, warm and quilted so the fill stays put.",
    image: images.categoryComforters,
    alt: "A man asleep under a striped duvet",
    href: null,
  },
];
