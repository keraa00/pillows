import { images, type ImageAsset } from "../assets/images";

export type Position = "back" | "side" | "stomach";
export const POSITIONS = [
  "back",
  "side",
  "stomach",
] as const satisfies readonly Position[];

export const positionLabels: Record<Position, string> = {
  back: "Back",
  side: "Side",
  stomach: "Stomach",
};

export function isPosition(value: string | undefined): value is Position {
  return POSITIONS.includes(value as Position);
}

export type Firmness = 1 | 2 | 3 | 4;
export type Fill =
  "Down" | "Down blend" | "Down and fiber" | "Down alternative";
export type SizeId = "standard" | "queen" | "king";
export type Tile = "mist" | "sand" | "sage";

export type ProductSize = {
  id: SizeId;
  label: string;
  dimensions: string;
  /** Added to the Standard price, in cents. */
  priceDelta: number;
};

export type ProductImage = { image: ImageAsset; alt: string };

export type Product = {
  slug: string;
  name: string;
  /** Standard-size price in integer cents. */
  price: number;
  /** Shown as "From $…" in listings. */
  fromPrice: boolean;
  firmness: Firmness;
  /** 0–100. */
  loft: number;
  fill: Fill;
  bestFor: Position[];
  tag?: { label: string; tone: "outline" | "navy" };
  /** Tile background behind the product shot. */
  tile: Tile;
  images: [ProductImage, ...ProductImage[]];
  description: string;
  details: string[];
  sizes: ProductSize[];
};

// Placeholder size pricing: Queen +$10 and King +$20 (the pair doubles both).
function sizes(queen = 1000, king = 2000): ProductSize[] {
  return [
    {
      id: "standard",
      label: "Standard",
      dimensions: "20 × 26 in",
      priceDelta: 0,
    },
    {
      id: "queen",
      label: "Queen",
      dimensions: "20 × 30 in",
      priceDelta: queen,
    },
    { id: "king", label: "King", dimensions: "20 × 36 in", priceDelta: king },
  ];
}

const lifestyle = {
  side: {
    image: images.sleeperOnSide,
    alt: "A woman asleep on her side on white pillows",
  },
  hugging: {
    image: images.sleeperHugging,
    alt: "A man asleep under a striped duvet, hugging his pillow",
  },
  morning: {
    image: images.morningStretch,
    alt: "A woman stretching in bed in front of a bright city window",
  },
} satisfies Record<string, ProductImage>;

export const products: Product[] = [
  {
    slug: "soft-support-hotel",
    name: "Soft Support Hotel Pillow",
    price: 6299,
    fromPrice: false,
    firmness: 1,
    loft: 45,
    fill: "Down blend",
    bestFor: ["stomach"],
    tile: "mist",
    images: [
      {
        image: images.pillowStudio,
        alt: "A plump white hotel pillow resting on a white bed",
      },
      lifestyle.hugging,
      lifestyle.morning,
    ],
    description:
      "The softest pillow on the menu, with a low loft that keeps a stomach sleeper's neck close to flat. It gives the moment you lie down, the way a good hotel bed does on the first night.",
    details: [
      "Down blend fill, gently filled for a low profile",
      "Cotton shell with a piped edge",
      "Soft support, low loft",
    ],
    sizes: sizes(),
  },
  {
    slug: "classic-soft-down",
    name: "Classic Soft Down",
    price: 6999,
    fromPrice: false,
    firmness: 2,
    loft: 55,
    fill: "Down",
    bestFor: ["stomach", "back"],
    tile: "sand",
    images: [
      {
        image: images.pillowsOnBed,
        alt: "Two soft white down pillows on a freshly made bed",
      },
      lifestyle.side,
      lifestyle.morning,
    ],
    description:
      "Pure down, filled so it gives under your head and springs back by morning. Soft enough for stomach sleepers, with enough body for back sleepers who like a lower pillow.",
    details: [
      "100% down fill",
      "Cotton shell with a piped edge",
      "Medium-soft support, medium loft",
    ],
    sizes: sizes(),
  },
  {
    slug: "touch-of-down-hotel",
    name: "Touch of Down Hotel Pillow",
    price: 6999,
    fromPrice: true,
    firmness: 2,
    loft: 62,
    fill: "Down and fiber",
    bestFor: ["back"],
    tag: { label: "Back in stock", tone: "outline" },
    tile: "sage",
    images: [
      {
        image: images.pillowStudio,
        alt: "A white pillow with a smooth cotton shell, close up",
      },
      lifestyle.side,
      lifestyle.hugging,
    ],
    description:
      "A fiber core for structure, wrapped in a layer of down for that first soft touch. It holds a back sleeper's head level with the spine all night.",
    details: [
      "Fiber core with a down outer layer",
      "Cotton shell with a piped edge",
      "Medium-soft support, medium loft",
    ],
    sizes: sizes(),
  },
  {
    slug: "eco-down-alternative",
    name: "Eco Down Alternative",
    price: 4499,
    fromPrice: false,
    firmness: 3,
    loft: 70,
    fill: "Down alternative",
    bestFor: ["back", "side", "stomach"],
    tile: "mist",
    images: [
      {
        image: images.pillowOnSofa,
        alt: "A square white pillow on a grey sofa beside a knitted throw",
      },
      lifestyle.morning,
      lifestyle.hugging,
    ],
    description:
      "Down-alternative fill with the loft of down and none of the feathers. Medium-firm, hypoallergenic and machine-washable, it works in any position.",
    details: [
      "Down-alternative fill, no feathers",
      "Hypoallergenic and machine-washable",
      "Medium-firm support, medium loft",
    ],
    sizes: sizes(),
  },
  {
    slug: "soft-and-firm-pair",
    name: "Soft and Firm Pair",
    price: 13298,
    fromPrice: true,
    firmness: 3,
    loft: 78,
    fill: "Down",
    bestFor: ["back", "side", "stomach"],
    tag: { label: "5% off", tone: "navy" },
    tile: "sand",
    images: [
      {
        image: images.pillowsStacked,
        alt: "Two down pillows stacked on a bed, in black and white",
      },
      lifestyle.side,
      lifestyle.morning,
    ],
    description:
      "One soft and one firm down pillow, so you can switch with your position or share the bed with someone who sleeps differently. Priced 5% below buying the two separately.",
    details: [
      "Two pillows: one soft, one firm",
      "100% down fill",
      "Cotton shells with a piped edge",
    ],
    sizes: sizes(2000, 4000),
  },
  {
    slug: "classic-firm-down",
    name: "Classic Firm Down",
    price: 7499,
    fromPrice: false,
    firmness: 4,
    loft: 92,
    fill: "Down",
    bestFor: ["side", "back"],
    tile: "sage",
    images: [
      {
        image: images.pillowOnRunner,
        alt: "A firm white down pillow lying on a grey bed runner",
      },
      lifestyle.side,
      lifestyle.hugging,
    ],
    description:
      "Densely filled down with the highest loft on the menu. It fills the gap between shoulder and ear, which is exactly what a side sleeper needs.",
    details: [
      "100% down fill, densely packed",
      "Cotton shell with a piped edge",
      "Firm support, high loft",
    ],
    sizes: sizes(),
  },
];

export function getProduct(slug: string | undefined) {
  return products.find((product) => product.slug === slug);
}

export const firmnessLabels: Record<Firmness, string> = {
  1: "Soft",
  2: "Medium soft",
  3: "Medium firm",
  4: "Firm",
};

export function loftLabel(loft: number) {
  if (loft < 50) return "Low";
  if (loft < 75) return "Medium";
  return "High";
}

export function bestForLabel(product: Product) {
  return product.bestFor.length === POSITIONS.length
    ? "All positions"
    : product.bestFor.map((position) => positionLabels[position]).join(", ");
}

export const tileClass: Record<Tile, string> = {
  mist: "bg-tile-mist",
  sand: "bg-tile-sand",
  sage: "bg-tile-sage",
};

export const careNotes: Record<"down" | "alternative", string[]> = {
  down: [
    "Fluff daily to keep the loft even.",
    "Spot clean the shell; dry clean or wash on a gentle cycle twice a year.",
    "Tumble dry low with two clean tennis balls until completely dry.",
  ],
  alternative: [
    "Machine wash cold on a gentle cycle.",
    "Tumble dry low and fluff by hand while warm.",
    "Use a pillow protector to keep it fresh between washes.",
  ],
};

export const shippingNotes = [
  "Fast delivery.",
  "Free returns and exchanges: you have 90 days and three free exchanges.",
  "Covered by the 30-night sleep better guarantee.",
];
