import {
  getProduct,
  type Product,
  type ProductSize,
  type SizeId,
} from "../data/products";

export type BagItem = { slug: string; size: SizeId; qty: number };

/** Multi-buy: 2+ of the same pillow (any size) saves 5%, 4+ saves 10%. */
export const MULTI_BUY_TIERS = [
  { minQty: 4, rate: 0.1 },
  { minQty: 2, rate: 0.05 },
] as const;

export function multiBuyRate(qty: number): number {
  return MULTI_BUY_TIERS.find((tier) => qty >= tier.minQty)?.rate ?? 0;
}

/** What the product page says about the next tier, given the total quantity of one pillow. */
export function multiBuyHint(qty: number) {
  const rate = multiBuyRate(qty);
  const next = [...MULTI_BUY_TIERS].reverse().find((tier) => qty < tier.minQty);
  return {
    rate,
    next: next ? { needed: next.minQty - qty, rate: next.rate } : null,
  };
}

export function unitPrice(product: Product, sizeId: SizeId): number {
  const size = product.sizes.find((s) => s.id === sizeId);
  return product.price + (size?.priceDelta ?? 0);
}

export type PricedLine = {
  key: string;
  product: Product;
  size: ProductSize;
  qty: number;
  unitPrice: number;
  /** Before any multi-buy discount, in cents. */
  total: number;
};

export type MultiBuyDiscount = {
  slug: string;
  name: string;
  qty: number;
  rate: number;
  /** Positive amount saved, in cents. */
  amount: number;
};

export type PricedBag = {
  lines: PricedLine[];
  discounts: MultiBuyDiscount[];
  count: number;
  subtotal: number;
  savings: number;
  total: number;
};

export const lineKey = (slug: string, size: SizeId) => `${slug}:${size}`;

/**
 * Prices the bag in integer cents. Multi-buy is worked out per product, summing
 * quantities across sizes, and rounded to the nearest cent once per product.
 * Items whose product or size no longer exists are dropped.
 */
export function priceBag(items: BagItem[]): PricedBag {
  const lines: PricedLine[] = [];
  for (const item of items) {
    const product = getProduct(item.slug);
    const size = product?.sizes.find((s) => s.id === item.size);
    if (!product || !size || item.qty < 1) continue;
    const price = unitPrice(product, size.id);
    lines.push({
      key: lineKey(item.slug, item.size),
      product,
      size,
      qty: item.qty,
      unitPrice: price,
      total: price * item.qty,
    });
  }

  const byProduct = new Map<
    string,
    { product: Product; qty: number; total: number }
  >();
  for (const line of lines) {
    const group = byProduct.get(line.product.slug) ?? {
      product: line.product,
      qty: 0,
      total: 0,
    };
    group.qty += line.qty;
    group.total += line.total;
    byProduct.set(line.product.slug, group);
  }

  const discounts: MultiBuyDiscount[] = [];
  for (const { product, qty, total } of byProduct.values()) {
    const rate = multiBuyRate(qty);
    if (rate > 0) {
      discounts.push({
        slug: product.slug,
        name: product.name,
        qty,
        rate,
        amount: Math.round(total * rate),
      });
    }
  }

  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const savings = discounts.reduce((sum, discount) => sum + discount.amount, 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  return {
    lines,
    discounts,
    count,
    subtotal,
    savings,
    total: subtotal - savings,
  };
}
