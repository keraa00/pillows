import { beforeEach, describe, expect, it, vi } from "vitest";

// Node has no localStorage; give the persisted store an in-memory one.
const memory = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => void memory.set(key, value),
  removeItem: (key: string) => void memory.delete(key),
});

const { useBag, selectCount, MAX_QTY } = await import("./bag");

beforeEach(() => {
  useBag.getState().clear();
});

describe("bag store", () => {
  it("adds a new line", () => {
    useBag.getState().add("classic-firm-down", "standard");
    expect(useBag.getState().items).toEqual([
      { slug: "classic-firm-down", size: "standard", qty: 1 },
    ]);
  });

  it("merges repeat adds of the same pillow and size", () => {
    const { add } = useBag.getState();
    add("classic-firm-down", "standard", 2);
    add("classic-firm-down", "standard", 1);
    expect(useBag.getState().items).toHaveLength(1);
    expect(selectCount(useBag.getState())).toBe(3);
  });

  it("keeps different sizes on separate lines", () => {
    const { add } = useBag.getState();
    add("classic-firm-down", "standard");
    add("classic-firm-down", "king");
    expect(useBag.getState().items).toHaveLength(2);
  });

  it("clamps quantities between 1 and the maximum", () => {
    const { add, setQty } = useBag.getState();
    add("eco-down-alternative", "queen", 50);
    expect(useBag.getState().items[0]?.qty).toBe(MAX_QTY);
    setQty("eco-down-alternative", "queen", 0);
    expect(useBag.getState().items[0]?.qty).toBe(1);
  });

  it("removes a line", () => {
    const { add, remove } = useBag.getState();
    add("classic-firm-down", "standard");
    add("soft-support-hotel", "standard");
    remove("classic-firm-down", "standard");
    expect(useBag.getState().items.map((i) => i.slug)).toEqual([
      "soft-support-hotel",
    ]);
  });

  it("persists items to storage", () => {
    useBag.getState().add("classic-soft-down", "queen", 2);
    const saved = JSON.parse(memory.get("kerim-bag") ?? "{}");
    expect(saved.state.items).toEqual([
      { slug: "classic-soft-down", size: "queen", qty: 2 },
    ]);
  });

  it("drops saved items for products that no longer exist", async () => {
    memory.set(
      "kerim-bag",
      JSON.stringify({
        state: {
          items: [
            { slug: "retired-pillow", size: "standard", qty: 1 },
            { slug: "classic-firm-down", size: "king", qty: 2 },
          ],
        },
        version: 1,
      }),
    );
    await useBag.persist.rehydrate();
    expect(useBag.getState().items).toEqual([
      { slug: "classic-firm-down", size: "king", qty: 2 },
    ]);
  });

  it("ignores malformed saved items and caps saved quantities", async () => {
    memory.set(
      "kerim-bag",
      JSON.stringify({
        state: {
          items: [
            null,
            "classic-firm-down",
            { slug: "classic-firm-down", size: "standard", qty: "3" },
            { slug: "classic-firm-down", size: "queen", qty: 1.5 },
            { slug: "soft-support-hotel", size: "giant", qty: 1 },
            { slug: "classic-soft-down", size: "king", qty: 99 },
          ],
        },
        version: 1,
      }),
    );
    await useBag.persist.rehydrate();
    expect(useBag.getState().items).toEqual([
      { slug: "classic-soft-down", size: "king", qty: MAX_QTY },
    ]);
  });
});
