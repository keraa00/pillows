import { Link } from "react-router";
import type { Product } from "../../data/products";
import { useAddToBag } from "../../hooks/useAddToBag";
import { cn } from "../../lib/cn";
import {
  reasons,
  toFinderParams,
  type CompleteAnswers,
} from "../../lib/finder";
import { formatPrice } from "../../lib/format";
import { useUI } from "../../store/ui";
import { CheckIcon, LinkIcon } from "../icons";
import ProductTile from "../product/ProductTile";
import { Button } from "../ui/Button";

type Props = {
  answers: CompleteAnswers;
  product: Product;
  onStartOver: () => void;
  headingLevel: 2 | 3;
  variant: "panel" | "page";
};

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-base text-linen underline decoration-brass decoration-1 underline-offset-6 transition hover:decoration-2";

export default function ConciergeResult({
  answers,
  product,
  onStartOver,
  headingLevel,
  variant,
}: Props) {
  const addToBag = useAddToBag();
  const showToast = useUI((state) => state.showToast);
  const why = reasons(answers, product);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const sharePath = `/finder?${toFinderParams(answers)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin + sharePath);
      showToast("Link copied. Send it to anyone who shares your bed.");
    } catch {
      showToast("Couldn’t copy. The link is in your address bar.");
    }
  }

  return (
    <div>
      <p className="text-base text-brass">Your pillow</p>
      <div className="mt-3 flex items-center gap-5">
        <ProductTile
          product={product}
          sizes="112px"
          alt=""
          className="w-24 shrink-0 sm:w-28"
        />
        <div>
          <Heading
            tabIndex={-1}
            data-autofocus=""
            className={cn(
              "leading-[1.05] text-linen outline-none",
              variant === "page"
                ? "text-[2.5rem] sm:text-[3rem]"
                : "text-[2.125rem] sm:text-[2.5rem]",
            )}
          >
            {product.name}
          </Heading>
          <p className="mt-2 text-lg text-linen">
            {product.fromPrice && "From "}
            {formatPrice(product.price)}
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {why.map((line) => (
          <li key={line} className="flex gap-3 text-base text-linen/90">
            <CheckIcon
              width={20}
              height={20}
              className="mt-0.5 shrink-0 text-brass"
            />
            {line}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button variant="brass" onClick={() => addToBag(product)}>
          Add to bag
        </Button>
        <Button variant="outline-light" onClick={onStartOver}>
          Start over
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-6">
        <Link to={`/product/${product.slug}`} className={linkClass}>
          See pillow details
        </Link>
        {variant === "page" ? (
          <button
            type="button"
            onClick={copyLink}
            className={cn(linkClass, "cursor-pointer")}
          >
            <LinkIcon width={18} height={18} />
            Copy link to this result
          </button>
        ) : (
          <Link to={sharePath} className={linkClass}>
            Open a shareable link
          </Link>
        )}
      </div>
    </div>
  );
}
