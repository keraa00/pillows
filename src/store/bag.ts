import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct, type SizeId } from "../data/products";
import type { BagItem } from "../lib/pricing";

export const MAX_QTY = 10;

type BagState = {
  items: BagItem[];
  add: (slug: string, size: SizeId, qty?: number) => void;
  setQty: (slug: string, size: SizeId, qty: number) => void;
  remove: (slug: string, size: SizeId) => void;
  clear: () => void;
};

const clampQty = (qty: number) =>
  Math.max(1, Math.min(MAX_QTY, Math.round(qty)));

// Saved bags come from the visitor's browser, so check every field.
const isValidItem = (item: unknown): item is BagItem => {
  if (typeof item !== "object" || item === null) return false;
  const { slug, size, qty } = item as Partial<BagItem>;
  const product = typeof slug === "string" ? getProduct(slug) : undefined;
  return (
    Boolean(product?.sizes.some((s) => s.id === size)) &&
    typeof qty === "number" &&
    Number.isInteger(qty) &&
    qty >= 1
  );
};

export const useBag = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      add: (slug, size, qty = 1) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.slug === slug && item.size === size,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item === existing
                  ? { ...item, qty: clampQty(item.qty + qty) }
                  : item,
              ),
            };
          }
          return {
            items: [...state.items, { slug, size, qty: clampQty(qty) }],
          };
        }),
      setQty: (slug, size, qty) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.slug === slug && item.size === size
              ? { ...item, qty: clampQty(qty) }
              : item,
          ),
        })),
      remove: (slug, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.slug === slug && item.size === size),
          ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "kerim-bag",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      // Drop anything saved for products or sizes that no longer exist.
      merge: (persisted, current) => {
        const items = (persisted as { items?: unknown } | undefined)?.items;
        return {
          ...current,
          items: Array.isArray(items)
            ? items
                .filter(isValidItem)
                .map((item) => ({ ...item, qty: clampQty(item.qty) }))
            : [],
        };
      },
    },
  ),
);

export const selectCount = (state: BagState) =>
  state.items.reduce((sum, item) => sum + item.qty, 0);
