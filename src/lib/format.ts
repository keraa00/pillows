const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Formats a price held in integer cents, e.g. 7499 → "$74.99". */
export function formatPrice(cents: number) {
  return usd.format(cents / 100);
}

export function pluralize(
  count: number,
  singular: string,
  plural = `${singular}s`,
) {
  return `${count} ${count === 1 ? singular : plural}`;
}
