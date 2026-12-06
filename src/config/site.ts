// Brand details and contact information live here, and only here.
// Replace the bracketed placeholders before launch.
export const site = {
  name: "Kerim Pillows",
  tagline: "Hotel-quality pillows, matched to how you sleep",
  description:
    "Hotel-quality pillows, matched to how you sleep. Free returns and exchanges, and a 30-night sleep better guarantee.",
  phone: "[YOUR PHONE]",
  email: "[YOUR EMAIL]",
  promo: {
    long: "Buy 2 of the same pillow, save 5%. Buy 4, save 10%.",
    short: "Buy 2, save 5%. Buy 4, save 10%.",
  },
  // Both claims came over from the old site. Set to null to hide them.
  ownership: "Veteran-owned business" as string | null,
  reviewCount: "20,000 five-star reviews" as string | null,
};

export const nav = [
  { label: "Shop", to: "/shop" },
  { label: "Hotel collections", to: "/collections" },
  { label: "Pillow finder", to: "/finder" },
  { label: "Journal", to: "/journal" },
  { label: "Help", to: "/help" },
] as const;

/** True while a contact detail is still a "[YOUR …]" placeholder. */
export function isPlaceholder(value: string) {
  return value.startsWith("[");
}
