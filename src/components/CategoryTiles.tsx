import { Link } from "react-router";
import { categories, type Category } from "../data/categories";
import { ArrowRightIcon } from "./icons";
import Badge from "./ui/Badge";
import ResponsiveImage from "./ui/ResponsiveImage";

type Props = { headingLevel?: 2 | 3 };

const sizes = "(min-width: 1280px) 384px, (min-width: 768px) 30vw, 100vw";

/** The three collections. Only pillows are on sale; the others are marked as arriving soon. */
export default function CategoryTiles({ headingLevel = 3 }: Props) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {categories.map((category) => (
        <li key={category.id} id={category.id}>
          {category.href ? (
            <Link to={category.href} className="group block rounded-card">
              <Tile category={category} headingLevel={headingLevel} />
            </Link>
          ) : (
            <Tile category={category} headingLevel={headingLevel} />
          )}
        </li>
      ))}
    </ul>
  );
}

function Tile({
  category,
  headingLevel,
}: {
  category: Category;
  headingLevel: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <div className="relative overflow-hidden rounded-card bg-stone">
        <ResponsiveImage
          image={category.image}
          alt={category.alt}
          sizes={sizes}
          imgClassName="aspect-[4/5] object-cover transition-transform duration-500 ease-hotel group-hover:scale-[1.03]"
        />
        {!category.href && (
          <Badge className="absolute top-4 left-4">Arriving soon</Badge>
        )}
      </div>
      <Heading className="mt-5 text-h3">{category.name}</Heading>
      <p className="mt-1 text-slate">{category.description}</p>
      {category.href && (
        <span className="mt-3 inline-flex items-center gap-2 font-medium text-navy underline decoration-brass-ink decoration-2 underline-offset-6">
          Shop pillows
          <ArrowRightIcon width={18} height={18} />
        </span>
      )}
    </>
  );
}
