import { m } from "motion/react";
import type { MouseEvent } from "react";
import { Link } from "react-router";
import { formatPrice } from "../../lib/format";
import { duration, ease } from "../../lib/motion";
import type { PricedLine } from "../../lib/pricing";
import { useBag } from "../../store/bag";
import ProductTile from "../product/ProductTile";
import Stepper from "../ui/Stepper";

type Props = { line: PricedLine; onNavigate: () => void };

export default function BagLine({ line, onNavigate }: Props) {
  const setQty = useBag((state) => state.setQty);
  const remove = useBag((state) => state.remove);
  const { product, size } = line;
  const href = `/product/${product.slug}`;

  // The removed row takes its button with it, so move focus to a neighbour first.
  function onRemove(event: MouseEvent<HTMLButtonElement>) {
    const row = event.currentTarget.closest("li");
    const neighbour = (
      row?.nextElementSibling ?? row?.previousElementSibling
    )?.querySelector<HTMLElement>("[data-remove]");
    const fallback = row
      ?.closest("[role=dialog], main")
      ?.querySelector<HTMLElement>("h1, h2");
    remove(product.slug, size.id);
    requestAnimationFrame(() => {
      if (neighbour?.isConnected) neighbour.focus();
      else if (fallback) {
        fallback.tabIndex = -1;
        fallback.focus();
      }
    });
  }

  return (
    <m.li
      layout
      initial={false}
      exit={{ opacity: 0, x: 32 }}
      transition={{ duration: duration.base, ease }}
      className="flex gap-4 py-5 first:pt-0"
    >
      <Link
        to={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="w-20 shrink-0"
      >
        <ProductTile product={product} sizes="80px" alt="" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={href}
            onClick={onNavigate}
            className="inline-block py-2 font-display text-2xl leading-tight text-navy hover:underline"
          >
            {product.name}
          </Link>
          <p className="pt-3 font-medium text-navy tabular-nums">
            {formatPrice(line.total)}
          </p>
        </div>
        <p className="text-base text-muted">
          {size.label} · {formatPrice(line.unitPrice)} each
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Stepper
            value={line.qty}
            onChange={(qty) => setQty(product.slug, size.id, qty)}
            label={`quantity of ${product.name}, ${size.label}`}
          />
          <button
            type="button"
            data-remove
            onClick={onRemove}
            className="min-h-11 cursor-pointer px-2 text-base text-muted underline underline-offset-4 transition hover:text-navy"
          >
            Remove
            <span className="sr-only">
              : {product.name}, {size.label}
            </span>
          </button>
        </div>
      </div>
    </m.li>
  );
}
