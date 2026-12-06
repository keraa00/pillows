import { Link } from "react-router";
import { products, type Product } from "../../data/products";
import { formatPrice } from "../../lib/format";
import ProductTile from "./ProductTile";

/** Up to three pillows that share a sleeping position, closest in firmness first. */
function pairsWith(product: Product) {
  return products
    .filter(
      (other) =>
        other.slug !== product.slug &&
        other.bestFor.some((position) => product.bestFor.includes(position)),
    )
    .sort(
      (a, b) =>
        Math.abs(a.firmness - product.firmness) -
        Math.abs(b.firmness - product.firmness),
    )
    .slice(0, 3);
}

export default function PairsWell({
  product,
  deferImages = false,
}: {
  product: Product;
  deferImages?: boolean;
}) {
  const picks = pairsWith(product);
  if (picks.length === 0) return null;
  return (
    <section aria-labelledby="pairs-title" className="mt-24">
      <h2 id="pairs-title" className="text-h2">
        Pairs well with
      </h2>
      <ul className="mt-10 grid gap-6 sm:grid-cols-3">
        {picks.map((pick) => (
          <li key={pick.slug}>
            <Link
              to={`/product/${pick.slug}`}
              className="group block rounded-card"
            >
              <ProductTile
                product={pick}
                sizes="(min-width: 640px) 30vw, 100vw"
                alt=""
                lift
                placeholder={deferImages}
              />
              <h3 className="mt-4 text-[1.75rem] leading-tight group-hover:underline">
                {pick.name}
              </h3>
              <p className="mt-1 text-slate">
                {pick.fromPrice && "From "}
                {formatPrice(pick.price)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
