// Brand details live here, and only here.
export const site = {
  name: "Kerim Pillows",
  /** Production address, used for canonical URLs. index.html repeats it for link previews. */
  url: "https://kerim-pillows-e-commerce.netlify.app",
  tagline: "Hotel-quality pillows, matched to how you sleep",
  description:
    "Hotel-quality pillows, matched to how you sleep. Free returns and exchanges, and a 30-night sleep better guarantee.",
  promo: {
    long: "Buy 2 of the same pillow, save 5%. Buy 4, save 10%.",
    short: "Buy 2, save 5%. Buy 4, save 10%.",
  },
};

export const nav = [
  { label: "Shop", to: "/shop" },
  { label: "Hotel collections", to: "/collections" },
  { label: "Pillow finder", to: "/finder" },
  { label: "Journal", to: "/journal" },
  { label: "Help", to: "/help" },
] as const;
