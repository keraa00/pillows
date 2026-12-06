import { AnimatePresence, m } from "motion/react";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { TagIcon } from "../components/icons";
import AnimatedPrice from "../components/product/AnimatedPrice";
import PairsWell from "../components/product/PairsWell";
import { FirmnessDots, LoftBar } from "../components/product/ProductAttributes";
import ProductGallery from "../components/product/ProductGallery";
import Accordion from "../components/ui/Accordion";
import Badge from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import Container from "../components/ui/Container";
import { PillRadioGroup } from "../components/ui/Pill";
import Stepper from "../components/ui/Stepper";
import {
  bestForLabel,
  careNotes,
  getProduct,
  shippingNotes,
  type Product,
  type SizeId,
} from "../data/products";
import { useAddToBag } from "../hooks/useAddToBag";
import { usePageMeta } from "../hooks/usePageMeta";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { formatPrice } from "../lib/format";
import { duration, ease } from "../lib/motion";
import { multiBuyHint, unitPrice } from "../lib/pricing";
import { afterNextPaint } from "../lib/schedule";
import { MAX_QTY, useBag } from "../store/bag";
import NotFoundPage from "./NotFoundPage";

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFoundPage />;
  // Keyed so switching between products ("pairs well with") resets size and quantity.
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  usePageMeta({ title: product.name, description: product.description });

  const addToBag = useAddToBag();
  const [size, setSize] = useState<SizeId>("standard");
  const [qty, setQty] = useState(1);
  const inBag = useBag((state) =>
    state.items
      .filter((item) => item.slug === product.slug)
      .reduce((sum, item) => sum + item.qty, 0),
  );
  const addButton = useRef<HTMLButtonElement>(null);
  // The first photo is the LCP element: other images wait until it's on screen.
  const [photoShown, setPhotoShown] = useState(false);
  const onFirstPhotoLoad = () =>
    void afterNextPaint().then(() => setPhotoShown(true));
  const showStickyBar = useScrolledPast(addButton);

  const price = unitPrice(product, size);
  const sizeLabel = product.sizes.find((s) => s.id === size)?.label ?? "";
  const add = () => addToBag(product, size, qty);

  return (
    <>
      <Container className="pt-6 pb-32 lg:pt-10 lg:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-base text-muted">
            <li>
              <Link
                to="/shop"
                className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:text-navy hover:underline"
              >
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <ProductGallery
              product={product}
              deferRest={!photoShown}
              onFirstPhotoLoad={onFirstPhotoLoad}
            />
          </div>

          <div>
            {product.tag && (
              <Badge tone={product.tag.tone}>{product.tag.label}</Badge>
            )}
            <h1 className="mt-3 text-[clamp(3.5rem,5vw,4.5rem)] leading-[0.95]">
              {product.name}
            </h1>
            <AnimatedPrice
              cents={price}
              className="mt-5 text-2xl font-medium text-navy"
            />
            <p className="text-base text-muted">
              {sizeLabel} size
              {product.slug === "soft-and-firm-pair" && ", two pillows"}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6 sm:grid-cols-4">
              <div>
                <dt className="text-sm text-muted">Firmness</dt>
                <dd className="mt-2">
                  <FirmnessDots value={product.firmness} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Loft</dt>
                <dd className="mt-2">
                  <LoftBar value={product.loft} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Fill</dt>
                <dd className="mt-1 text-base text-slate">{product.fill}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Best for</dt>
                <dd className="mt-1 text-base text-slate">
                  {bestForLabel(product)}
                </dd>
              </div>
            </dl>

            <p className="mt-8 max-w-prose text-lead text-slate">
              {product.description}
            </p>

            <PillRadioGroup
              name="size"
              legend="Size"
              className="mt-8"
              value={size}
              onChange={setSize}
              options={product.sizes.map((s) => ({
                value: s.id,
                label: s.label,
                detail: s.priceDelta
                  ? `${s.dimensions} · +${formatPrice(s.priceDelta)}`
                  : s.dimensions,
              }))}
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Stepper
                value={qty}
                onChange={setQty}
                label="quantity"
                max={MAX_QTY}
              />
              <Button
                ref={addButton}
                size="lg"
                onClick={add}
                className="flex-1 sm:flex-none"
              >
                Add to bag
              </Button>
            </div>
            <MultiBuyHint total={inBag + qty} inBag={inBag} />

            <Accordion
              headingLevel={2}
              className="mt-10"
              items={[
                {
                  id: "details",
                  title: "Details",
                  content: (
                    <ul className="list-disc space-y-1 pl-5">
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                      <li>
                        Sizes:{" "}
                        {product.sizes
                          .map((s) => `${s.label} ${s.dimensions}`)
                          .join(", ")}
                      </li>
                    </ul>
                  ),
                },
                {
                  id: "care",
                  title: "Care",
                  content: (
                    <ul className="list-disc space-y-1 pl-5">
                      {careNotes[
                        product.fill === "Down alternative"
                          ? "alternative"
                          : "down"
                      ].map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "shipping",
                  title: "Shipping and returns",
                  content: (
                    <ul className="list-disc space-y-1 pl-5">
                      {shippingNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        </div>

        <PairsWell product={product} deferImages={!photoShown} />
      </Container>

      <StickyAddToBag
        show={showStickyBar}
        product={product}
        price={price}
        sizeLabel={sizeLabel}
        onAdd={add}
      />
    </>
  );
}

/** "Add one more for 5% off", counting what's already in the bag. */
function MultiBuyHint({ total, inBag }: { total: number; inBag: number }) {
  const { rate, next } = multiBuyHint(total);
  const already = inBag > 0 ? `With ${inBag} already in your bag: ` : "";
  let message: string;
  if (!next) message = `${already}10% multi-buy discount applies.`;
  else if (rate === 0) message = `${already}Add one more for 5% off.`;
  else
    message = `${already}5% off applies. Add ${next.needed === 1 ? "one" : next.needed} more for 10% off.`;
  return (
    <p
      aria-live="polite"
      className="mt-4 flex items-center gap-2 text-base text-brass-ink"
    >
      <TagIcon width={18} height={18} className="shrink-0" />
      {message}
    </p>
  );
}

type StickyProps = {
  show: boolean;
  product: Product;
  price: number;
  sizeLabel: string;
  onAdd: () => void;
};

/** Mobile only: appears once the main Add to bag button has scrolled away. */
function StickyAddToBag({
  show,
  product,
  price,
  sizeLabel,
  onAdd,
}: StickyProps) {
  return (
    <AnimatePresence>
      {show && (
        <m.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: duration.base, ease }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur-sm md:hidden"
        >
          <Container className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate font-display text-xl leading-tight text-navy">
                {product.name}
              </p>
              <p className="text-sm text-muted">
                {sizeLabel} · {formatPrice(price)}
              </p>
            </div>
            <Button onClick={onAdd} className="shrink-0">
              Add to bag
            </Button>
          </Container>
        </m.div>
      )}
    </AnimatePresence>
  );
}
