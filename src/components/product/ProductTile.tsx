import { tileClass, type Product } from "../../data/products";
import { cn } from "../../lib/cn";
import ResponsiveImage from "../ui/ResponsiveImage";

type Props = {
  product: Product;
  sizes: string;
  /** Defaults to the product's first image. */
  imageIndex?: number;
  /** Empty when the product name sits right beside the image. */
  alt?: string;
  priority?: boolean;
  lift?: boolean;
  /** Holds the space with the tile colour until the image may load. */
  placeholder?: boolean;
  className?: string;
};

/** A product shot on its tile colour. Lifts slightly on hover (devices with hover only). */
export default function ProductTile({
  product,
  sizes,
  imageIndex = 0,
  alt,
  priority,
  lift = false,
  placeholder = false,
  className,
}: Props) {
  const shot = product.images[imageIndex] ?? product.images[0];
  return (
    <div
      className={cn(
        "overflow-hidden rounded-card",
        tileClass[product.tile],
        className,
      )}
    >
      {placeholder ? (
        <div className="aspect-square" />
      ) : (
        <ResponsiveImage
          image={shot.image}
          alt={alt ?? shot.alt}
          sizes={sizes}
          priority={priority}
          className={cn(
            lift &&
              "transition-transform duration-300 ease-hotel group-hover:-translate-y-1.5",
          )}
          imgClassName="aspect-square object-cover mix-blend-multiply"
        />
      )}
    </div>
  );
}
