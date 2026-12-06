import { AnimatePresence, m } from "motion/react";
import { Link } from "react-router";
import { bestForLabel, type Product } from "../../data/products";
import { formatPrice } from "../../lib/format";
import { duration, ease } from "../../lib/motion";
import { FirmnessDots, LoftBar } from "../product/ProductAttributes";
import ProductTile from "../product/ProductTile";
import Badge from "../ui/Badge";
import { Button } from "../ui/Button";

type Props = {
  products: Product[];
  onAdd: (product: Product) => void;
  headingLevel: 2 | 3;
};

/** Stacked cards for screens under 768px, so nothing scrolls sideways. */
export default function MenuCards({ products, onAdd, headingLevel }: Props) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="mt-4 space-y-4 md:hidden">
      <AnimatePresence initial={false}>
        {products.map((product) => (
          <m.li
            key={product.slug}
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease }}
            className="relative rounded-card border border-line bg-white p-4"
          >
            <div className="flex gap-4">
              <ProductTile
                product={product}
                sizes="96px"
                alt=""
                className="w-24 shrink-0 self-start"
              />
              <div className="min-w-0 flex-1">
                <Heading className="text-[1.625rem] leading-tight">
                  {/* The name's link covers the whole card; the button sits above it. */}
                  <Link
                    to={`/product/${product.slug}`}
                    className="inline-block py-1.5 text-navy after:absolute after:inset-0 after:rounded-card"
                  >
                    {product.name}
                  </Link>
                </Heading>
                {product.tag && (
                  <div className="mt-1.5">
                    <Badge tone={product.tag.tone}>{product.tag.label}</Badge>
                  </div>
                )}
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-base">
              <div>
                <dt className="text-sm text-muted">Firmness</dt>
                <dd className="mt-1">
                  <FirmnessDots value={product.firmness} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Loft</dt>
                <dd className="mt-1">
                  <LoftBar value={product.loft} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Fill</dt>
                <dd className="text-slate">{product.fill}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Best for</dt>
                <dd className="text-slate">{bestForLabel(product)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-lg font-medium text-navy">
                {product.fromPrice && (
                  <span className="font-normal text-muted">From </span>
                )}
                {formatPrice(product.price)}
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onAdd(product)}
                className="relative z-10"
              >
                <span>
                  Add<span className="sr-only"> {product.name}</span> to bag
                </span>
              </Button>
            </div>
          </m.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
