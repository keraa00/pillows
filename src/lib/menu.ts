import type { Position, Product } from "../data/products";

export type SortKey = "recommended" | "firmness" | "loft" | "price";
export type PositionFilter = Position | "all";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "firmness", label: "Firmness: soft to firm" },
  { value: "loft", label: "Loft: low to high" },
  { value: "price", label: "Price: low to high" },
];

export function parseSort(value: string | null): SortKey {
  return SORT_OPTIONS.some((option) => option.value === value)
    ? (value as SortKey)
    : "recommended";
}

/** Filters by position and sorts; ties keep the catalogue order. */
export function menuProducts(
  products: Product[],
  position: PositionFilter,
  sort: SortKey,
) {
  const order = new Map(
    products.map((product, index) => [product.slug, index]),
  );
  const filtered =
    position === "all"
      ? products
      : products.filter((product) => product.bestFor.includes(position));
  if (sort === "recommended") return filtered;
  const value = (product: Product) =>
    sort === "firmness"
      ? product.firmness
      : sort === "loft"
        ? product.loft
        : product.price;
  return [...filtered].sort(
    (a, b) => value(a) - value(b) || order.get(a.slug)! - order.get(b.slug)!,
  );
}
