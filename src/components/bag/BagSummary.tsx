import { formatPrice } from "../../lib/format";
import type { PricedBag } from "../../lib/pricing";

/** Subtotal, multi-buy savings per pillow, and total. */
export default function BagSummary({ bag }: { bag: PricedBag }) {
  return (
    <dl className="space-y-2 text-base">
      <div className="flex justify-between gap-4">
        <dt className="text-slate">Subtotal</dt>
        <dd className="text-navy tabular-nums">{formatPrice(bag.subtotal)}</dd>
      </div>
      {bag.discounts.map((discount) => (
        <div key={discount.slug} className="flex justify-between gap-4">
          <dt className="text-slate">
            Multi-buy {Math.round(discount.rate * 100)}% off · {discount.name} (
            {discount.qty})
          </dt>
          <dd className="whitespace-nowrap text-brass-ink tabular-nums">
            −{formatPrice(discount.amount)}
          </dd>
        </div>
      ))}
      <div className="flex justify-between gap-4 border-t border-line pt-3 text-lg font-semibold text-navy">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatPrice(bag.total)}</dd>
      </div>
    </dl>
  );
}
