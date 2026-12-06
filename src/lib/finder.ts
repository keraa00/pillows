import { getProduct, type Product } from "../data/products";

export type SleepPosition = "back" | "side" | "stomach" | "mixed";
export type Temperature = "warm" | "neutral" | "cool" | "unsure";
export type FillPreference = "down" | "alt" | "any";

export type FinderAnswers = {
  p?: SleepPosition;
  t?: Temperature;
  f?: FillPreference;
};

export type CompleteAnswers = Required<FinderAnswers>;

export type StepKey = keyof FinderAnswers;

export type FinderStep<K extends StepKey = StepKey> = {
  key: K;
  question: string;
  options: { value: NonNullable<FinderAnswers[K]>; label: string }[];
};

export const FINDER_STEPS = [
  {
    key: "p",
    question: "How do you usually fall asleep?",
    options: [
      { value: "back", label: "On my back" },
      { value: "side", label: "On my side" },
      { value: "stomach", label: "On my stomach" },
      { value: "mixed", label: "It changes" },
    ],
  },
  {
    key: "t",
    question: "Do you sleep warm or cool?",
    options: [
      { value: "warm", label: "Warm" },
      { value: "neutral", label: "Just right" },
      { value: "cool", label: "Cool" },
      { value: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "f",
    question: "Down or down alternative?",
    options: [
      { value: "down", label: "Real down" },
      { value: "alt", label: "Down alternative" },
      { value: "any", label: "No preference" },
    ],
  },
] as const satisfies readonly [
  FinderStep<"p">,
  FinderStep<"t">,
  FinderStep<"f">,
];

const BY_POSITION: Record<SleepPosition, string> = {
  back: "touch-of-down-hotel",
  side: "classic-firm-down",
  stomach: "soft-support-hotel",
  mixed: "soft-and-firm-pair",
};

/** Down alternative wins over position; otherwise the position decides. */
export function recommendSlug(answers: CompleteAnswers): string {
  return answers.f === "alt" ? "eco-down-alternative" : BY_POSITION[answers.p];
}

export function recommend(answers: CompleteAnswers): Product {
  const product = getProduct(recommendSlug(answers));
  if (!product)
    throw new Error(
      `Finder points at a missing product: ${recommendSlug(answers)}`,
    );
  return product;
}

export function isComplete(answers: FinderAnswers): answers is CompleteAnswers {
  return Boolean(answers.p && answers.t && answers.f);
}

/** Three "why" lines: position reason, temperature tip, fill note. */
export function reasons(
  answers: CompleteAnswers,
  product: Product,
): [string, string, string] {
  const loft = `It has a loft of ${product.loft} out of 100.`;
  const position: Record<SleepPosition, string> = {
    back: `Back sleepers need a medium loft that keeps the head level with the spine. ${loft}`,
    side: `Side sleepers need a high, supportive pillow to fill the gap between shoulder and ear. ${loft}`,
    stomach: `Stomach sleepers need a soft, low pillow so the neck isn't bent back. ${loft}`,
    mixed:
      product.slug === "soft-and-firm-pair"
        ? "You change positions, so a soft and a firm pillow let you switch with you."
        : "You change positions, so medium-firm support that works in all of them is the safe choice.",
  };

  const temperature: Record<Temperature, string> = {
    warm: "You sleep warm: a breathable cotton percale pillowcase will keep it cool, and flipping to the cool side helps.",
    neutral:
      "You sleep at a comfortable temperature, so any cotton pillowcase works; sateen feels the most hotel-like.",
    cool: "You sleep cool: a smooth sateen pillowcase adds a little warmth around your face.",
    unsure:
      "Not sure how you sleep? Start with a cotton percale pillowcase; it suits warm and cool sleepers alike.",
  };

  const isAlternative = product.fill === "Down alternative";
  let fill: string;
  if (isAlternative) {
    fill =
      "Down alternative is hypoallergenic, feather-free and machine-washable.";
  } else if (product.fill === "Down") {
    fill =
      "Real down compresses gently under your head and recovers its loft overnight.";
  } else {
    fill = `${product.fill} fill: real down for softness, with enough structure to hold its shape.`;
  }
  if (answers.f === "any")
    fill = `No fill preference, so we went with what suits your position. ${fill}`;

  return [position[answers.p], temperature[answers.t], fill];
}

const VALID = {
  p: new Set<string>(["back", "side", "stomach", "mixed"]),
  t: new Set<string>(["warm", "neutral", "cool", "unsure"]),
  f: new Set<string>(["down", "alt", "any"]),
};

/**
 * Reads answers from `?p=side&t=warm&f=down`. Answers count in order:
 * reading stops at the first missing or invalid one.
 */
export function parseFinderParams(params: URLSearchParams): FinderAnswers {
  const answers: Record<string, string> = {};
  for (const key of ["p", "t", "f"] as const) {
    const value = params.get(key);
    if (!value || !VALID[key].has(value)) break;
    answers[key] = value;
  }
  return answers as FinderAnswers;
}

export function toFinderParams(answers: FinderAnswers): URLSearchParams {
  const params = new URLSearchParams();
  for (const key of ["p", "t", "f"] as const) {
    const value = answers[key];
    if (!value) break;
    params.set(key, value);
  }
  return params;
}
