import { describe, expect, it } from "vitest";
import {
  FINDER_STEPS,
  isComplete,
  parseFinderParams,
  reasons,
  recommend,
  recommendSlug,
  toFinderParams,
  type CompleteAnswers,
  type FillPreference,
  type SleepPosition,
  type Temperature,
} from "./finder";

const positions = FINDER_STEPS[0].options.map(
  (o) => o.value,
) as SleepPosition[];
const temperatures = FINDER_STEPS[1].options.map(
  (o) => o.value,
) as Temperature[];
const fills = FINDER_STEPS[2].options.map((o) => o.value) as FillPreference[];

const expectedByPosition: Record<SleepPosition, string> = {
  back: "touch-of-down-hotel",
  side: "classic-firm-down",
  stomach: "soft-support-hotel",
  mixed: "soft-and-firm-pair",
};

const allAnswers: CompleteAnswers[] = positions.flatMap((p) =>
  temperatures.flatMap((t) => fills.map((f) => ({ p, t, f }))),
);

describe("recommendSlug", () => {
  it("covers all 48 combinations", () => {
    expect(allAnswers).toHaveLength(48);
  });

  it.each(allAnswers)("p=$p t=$t f=$f", (answers) => {
    const expected =
      answers.f === "alt"
        ? "eco-down-alternative"
        : expectedByPosition[answers.p];
    expect(recommendSlug(answers)).toBe(expected);
  });

  it("lets down alternative override every position", () => {
    for (const p of positions) {
      expect(recommendSlug({ p, t: "neutral", f: "alt" })).toBe(
        "eco-down-alternative",
      );
    }
  });
});

describe("reasons", () => {
  it.each(allAnswers)("gives three lines for p=$p t=$t f=$f", (answers) => {
    const lines = reasons(answers, recommend(answers));
    expect(lines).toHaveLength(3);
    for (const line of lines) expect(line.length).toBeGreaterThan(20);
  });

  it("mentions the pillow's loft for a single position", () => {
    const answers: CompleteAnswers = { p: "side", t: "warm", f: "down" };
    expect(reasons(answers, recommend(answers))[0]).toContain("92 out of 100");
  });

  it("explains down alternative when it is chosen", () => {
    const answers: CompleteAnswers = { p: "back", t: "cool", f: "alt" };
    expect(reasons(answers, recommend(answers))[2]).toMatch(/hypoallergenic/);
  });

  it("explains the no-preference choice", () => {
    const answers: CompleteAnswers = { p: "stomach", t: "unsure", f: "any" };
    expect(reasons(answers, recommend(answers))[2]).toMatch(
      /^No fill preference/,
    );
  });
});

describe("finder URL params", () => {
  it("round-trips complete answers", () => {
    for (const answers of allAnswers) {
      expect(parseFinderParams(toFinderParams(answers))).toEqual(answers);
    }
  });

  it("reads the example share link", () => {
    expect(
      parseFinderParams(new URLSearchParams("p=side&t=warm&f=down")),
    ).toEqual({
      p: "side",
      t: "warm",
      f: "down",
    });
  });

  it("keeps partial answers in order", () => {
    expect(parseFinderParams(new URLSearchParams("p=back&t=cool"))).toEqual({
      p: "back",
      t: "cool",
    });
  });

  it("stops at the first invalid or missing answer", () => {
    expect(
      parseFinderParams(new URLSearchParams("p=sofa&t=warm&f=down")),
    ).toEqual({});
    expect(
      parseFinderParams(new URLSearchParams("p=side&t=hot&f=down")),
    ).toEqual({ p: "side" });
    expect(parseFinderParams(new URLSearchParams("t=warm&f=down"))).toEqual({});
  });

  it("writes only answered steps", () => {
    expect(toFinderParams({ p: "stomach" }).toString()).toBe("p=stomach");
    expect(toFinderParams({}).toString()).toBe("");
  });

  it("knows when answers are complete", () => {
    expect(isComplete({ p: "side", t: "warm" })).toBe(false);
    expect(isComplete({ p: "side", t: "warm", f: "any" })).toBe(true);
  });
});
