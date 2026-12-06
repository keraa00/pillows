import { AnimatePresence, m } from "motion/react";
import type { MouseEvent } from "react";
import { Link, useNavigate } from "react-router";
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
  caption: string;
};

const th = "py-3 pr-4 text-sm font-medium text-muted";

/** The comparison table, from 768px up. Below that, MenuCards takes over. */
export default function MenuTable({ products, onAdd, caption }: Props) {
  const navigate = useNavigate();

  // The whole row opens the product page; the name is the real link for keyboards and screen readers.
  function onRowClick(event: MouseEvent, slug: string) {
    if ((event.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    navigate(`/product/${slug}`);
  }

  return (
    <table className="mt-4 hidden w-full border-collapse text-left md:table">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className={th}>
            Pillow
          </th>
          <th scope="col" className={th}>
            Firmness
          </th>
          <th scope="col" className={th}>
            Loft
          </th>
          <th scope="col" className={`${th} hidden lg:table-cell`}>
            Fill
          </th>
          <th scope="col" className={`${th} hidden lg:table-cell`}>
            Best for
          </th>
          <th scope="col" className={`${th} text-right`}>
            Price
          </th>
          <th scope="col" className="py-3">
            <span className="sr-only">Add to bag</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <AnimatePresence initial={false}>
          {products.map((product) => (
            <m.tr
              key={product.slug}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.base, ease }}
              onClick={(event) => onRowClick(event, product.slug)}
              className="group cursor-pointer border-b border-line transition-colors hover:bg-white"
            >
              <td className="py-4 pr-4">
                <div className="flex items-center gap-5">
                  <ProductTile
                    product={product}
                    sizes="88px"
                    alt=""
                    lift
                    className="w-[88px] shrink-0"
                  />
                  <div>
                    <Link
                      to={`/product/${product.slug}`}
                      className="inline-block py-1.5 font-display text-[1.75rem] leading-tight text-navy decoration-1 underline-offset-4 group-hover:underline"
                    >
                      {product.name}
                    </Link>
                    {product.tag && (
                      <div className="mt-1.5">
                        <Badge tone={product.tag.tone}>
                          {product.tag.label}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="py-4 pr-4">
                <FirmnessDots value={product.firmness} />
              </td>
              <td className="py-4 pr-4">
                <LoftBar value={product.loft} />
              </td>
              <td className="hidden py-4 pr-4 text-base text-slate lg:table-cell">
                {product.fill}
              </td>
              <td className="hidden py-4 pr-4 text-base text-slate lg:table-cell">
                {bestForLabel(product)}
              </td>
              <td className="py-4 pr-4 text-right text-base font-medium whitespace-nowrap text-navy">
                {product.fromPrice && (
                  <span className="font-normal text-muted">From </span>
                )}
                {formatPrice(product.price)}
              </td>
              <td className="py-4 text-right">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onAdd(product)}
                  className="whitespace-nowrap"
                >
                  <span>
                    Add<span className="sr-only"> {product.name}</span> to bag
                  </span>
                </Button>
              </td>
            </m.tr>
          ))}
        </AnimatePresence>
      </tbody>
    </table>
  );
}
