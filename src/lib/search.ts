import type { Product } from "../data/products";

const normalize = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

/**
 * Fuzzy subsequence score: every query character must appear in order.
 * Exact substrings, word starts and consecutive runs score higher; null means no match.
 */
export function fuzzyScore(query: string, text: string): number | null {
  const q = normalize(query).replace(/ /g, "");
  const t = normalize(text);
  if (!q) return null;

  let score = 0;
  let from = 0;
  let previous = -2;
  for (const char of q) {
    const found = t.indexOf(char, from);
    if (found === -1) return null;
    const wordStart = found === 0 || t[found - 1] === " ";
    score += 1 + (wordStart ? 3 : 0) + (found === previous + 1 ? 2 : 0);
    previous = found;
    from = found + 1;
  }

  const phrase = normalize(query).trim();
  const at = t.indexOf(phrase);
  if (at !== -1) score += at === 0 || t[at - 1] === " " ? 12 : 8;

  // Prefer shorter texts when the same characters match.
  return score - t.length * 0.01;
}

export type SearchResult = {
  product: Product;
  score: number;
  matched: "name" | "fill";
};

/** Searches product names and fills, best first. */
export function searchProducts(
  query: string,
  products: Product[],
): SearchResult[] {
  if (!normalize(query).trim()) return [];
  const results: SearchResult[] = [];
  for (const product of products) {
    const name = fuzzyScore(query, product.name);
    const fill = fuzzyScore(query, product.fill);
    if (name === null && fill === null) continue;
    const matched =
      name !== null && (fill === null || name >= fill) ? "name" : "fill";
    results.push({
      product,
      score: (matched === "name" ? name : fill) ?? 0,
      matched,
    });
  }
  return results.sort((a, b) => b.score - a.score);
}
