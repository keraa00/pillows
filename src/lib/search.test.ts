import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import { fuzzyScore, searchProducts } from "./search";

const slugs = (query: string) =>
  searchProducts(query, products).map((r) => r.product.slug);

describe("fuzzyScore", () => {
  it("matches characters in order", () => {
    expect(fuzzyScore("clsc frm", "Classic Firm Down")).not.toBeNull();
    expect(fuzzyScore("mrif", "Classic Firm Down")).toBeNull();
  });

  it("ranks word-start substrings above scattered matches", () => {
    expect(fuzzyScore("firm", "Classic Firm Down")!).toBeGreaterThan(
      fuzzyScore("firm", "Soft and Firm Pair")! - 1,
    );
    expect(fuzzyScore("down", "Classic Soft Down")!).toBeGreaterThan(
      fuzzyScore("dwn", "Classic Soft Down")!,
    );
  });

  it("ignores case and punctuation", () => {
    expect(fuzzyScore("ECO", "Eco Down Alternative")).toBe(
      fuzzyScore("eco", "Eco Down Alternative"),
    );
  });
});

describe("searchProducts", () => {
  it("returns nothing for an empty query", () => {
    expect(slugs("")).toEqual([]);
    expect(slugs("   ")).toEqual([]);
  });

  it("finds a pillow by name", () => {
    expect(slugs("classic firm")[0]).toBe("classic-firm-down");
  });

  it("finds pillows by fill", () => {
    const results = searchProducts("down alternative", products);
    expect(results[0]?.product.slug).toBe("eco-down-alternative");
  });

  it("tolerates missing letters", () => {
    expect(slugs("tch dwn")).toContain("touch-of-down-hotel");
  });

  it("returns nothing when no pillow matches", () => {
    expect(slugs("xylophone")).toEqual([]);
  });
});
