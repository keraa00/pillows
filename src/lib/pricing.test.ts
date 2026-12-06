import { describe, expect, it } from "vitest";
import { multiBuyHint, multiBuyRate, priceBag, unitPrice } from "./pricing";
import { getProduct } from "../data/products";

const firm = "classic-firm-down"; // $74.99
const softSupport = "soft-support-hotel"; // $62.99

describe("multiBuyRate", () => {
  it.each([
    [0, 0],
    [1, 0],
    [2, 0.05],
    [3, 0.05],
    [4, 0.1],
    [10, 0.1],
  ])("%i of the same pillow → %f", (qty, rate) => {
    expect(multiBuyRate(qty)).toBe(rate);
  });
});

describe("multiBuyHint", () => {
  it("asks for one more at a single pillow", () => {
    expect(multiBuyHint(1)).toEqual({
      rate: 0,
      next: { needed: 1, rate: 0.05 },
    });
  });
  it("points at the 10% tier once 5% applies", () => {
    expect(multiBuyHint(2)).toEqual({
      rate: 0.05,
      next: { needed: 2, rate: 0.1 },
    });
    expect(multiBuyHint(3)).toEqual({
      rate: 0.05,
      next: { needed: 1, rate: 0.1 },
    });
  });
  it("has no next tier at four or more", () => {
    expect(multiBuyHint(4)).toEqual({ rate: 0.1, next: null });
  });
});

describe("unitPrice", () => {
  it("adds the size difference to the Standard price", () => {
    const product = getProduct(firm)!;
    expect(unitPrice(product, "standard")).toBe(7499);
    expect(unitPrice(product, "queen")).toBe(8499);
    expect(unitPrice(product, "king")).toBe(9499);
  });
  it("doubles the size difference for the pair", () => {
    expect(unitPrice(getProduct("soft-and-firm-pair")!, "king")).toBe(
      13298 + 4000,
    );
  });
});

describe("priceBag", () => {
  it("is empty for an empty bag", () => {
    expect(priceBag([])).toMatchObject({
      count: 0,
      subtotal: 0,
      savings: 0,
      total: 0,
      lines: [],
    });
  });

  it("gives no discount for a single pillow", () => {
    const bag = priceBag([{ slug: firm, size: "standard", qty: 1 }]);
    expect(bag).toMatchObject({
      count: 1,
      subtotal: 7499,
      savings: 0,
      total: 7499,
    });
  });

  it("takes 5% off two of the same pillow", () => {
    const bag = priceBag([{ slug: firm, size: "standard", qty: 2 }]);
    expect(bag.subtotal).toBe(14998);
    expect(bag.savings).toBe(750); // 749.9 rounds to 750
    expect(bag.total).toBe(14248);
    expect(bag.discounts).toEqual([
      {
        slug: firm,
        name: "Classic Firm Down",
        qty: 2,
        rate: 0.05,
        amount: 750,
      },
    ]);
  });

  it("takes 10% off four or more", () => {
    const bag = priceBag([{ slug: firm, size: "standard", qty: 4 }]);
    expect(bag.savings).toBe(3000); // 29996 × 10% = 2999.6
    expect(bag.total).toBe(26996);
  });

  it("counts the same pillow across sizes", () => {
    const bag = priceBag([
      { slug: firm, size: "standard", qty: 1 },
      { slug: firm, size: "king", qty: 1 },
    ]);
    expect(bag.subtotal).toBe(7499 + 9499);
    expect(bag.savings).toBe(Math.round((7499 + 9499) * 0.05));
  });

  it("reaches the 10% tier across sizes", () => {
    const bag = priceBag([
      { slug: firm, size: "standard", qty: 2 },
      { slug: firm, size: "queen", qty: 2 },
    ]);
    expect(bag.discounts[0]?.rate).toBe(0.1);
  });

  it("does not combine different pillows", () => {
    const bag = priceBag([
      { slug: firm, size: "standard", qty: 1 },
      { slug: softSupport, size: "standard", qty: 1 },
    ]);
    expect(bag.savings).toBe(0);
    expect(bag.discounts).toEqual([]);
  });

  it("discounts each pillow at its own tier", () => {
    const bag = priceBag([
      { slug: firm, size: "standard", qty: 4 },
      { slug: softSupport, size: "standard", qty: 2 },
    ]);
    expect(bag.savings).toBe(
      Math.round(29996 * 0.1) + Math.round(12598 * 0.05),
    );
    expect(bag.total).toBe(bag.subtotal - bag.savings);
  });

  it("rounds to whole cents once per pillow", () => {
    const bag = priceBag([{ slug: softSupport, size: "standard", qty: 3 }]);
    // 18897 × 5% = 944.85 → 945
    expect(bag.savings).toBe(945);
    expect(Number.isInteger(bag.total)).toBe(true);
  });

  it("drops unknown products, unknown sizes and empty lines", () => {
    const bag = priceBag([
      { slug: "gone", size: "standard", qty: 2 },
      { slug: firm, size: "standard", qty: 0 },
      { slug: firm, size: "euro" as never, qty: 1 },
    ]);
    expect(bag.lines).toEqual([]);
    expect(bag.total).toBe(0);
  });
});
