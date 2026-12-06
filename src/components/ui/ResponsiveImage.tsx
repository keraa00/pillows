import { cn } from "../../lib/cn";
import type { ImageAsset } from "../../assets/images";

type Props = {
  image: ImageAsset;
  alt: string;
  /** The rendered width, e.g. "(min-width: 1024px) 560px, 100vw". */
  sizes: string;
  /** For the LCP image: eager, high fetch priority. Everything else is lazy. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  onLoad?: () => void;
  onError?: () => void;
};

/** AVIF and WebP at the widths the layout actually shows, with intrinsic size to prevent shifts. */
export default function ResponsiveImage({
  image,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
  onLoad,
  onError,
}: Props) {
  return (
    <picture className={cn("block", className)}>
      {Object.entries(image.sources).map(([format, srcSet]) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={srcSet}
          sizes={sizes}
        />
      ))}
      <img
        src={image.img.src}
        width={image.img.w}
        height={image.img.h}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "auto" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={cn("h-auto w-full", imgClassName)}
        onLoad={onLoad}
        onError={onError}
      />
    </picture>
  );
}
