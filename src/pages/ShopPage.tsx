import { useParams, useSearchParams } from "react-router";
import PillowMenu from "../components/menu/PillowMenu";
import Container from "../components/ui/Container";
import { isPosition, type Position } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { parseSort, type PositionFilter, type SortKey } from "../lib/menu";
import NotFoundPage from "./NotFoundPage";

const intros: Record<PositionFilter, string> = {
  all: "Six pillows, compared the way a good hotel lays out its pillow menu. Filter by how you sleep and sort by what matters to you.",
  back: "Back sleepers need a medium loft that keeps the head level with the spine: not so flat that it tips back, not so high that it pushes forward.",
  side: "Side sleepers need the most support: a high, firm pillow that fills the gap between shoulder and ear.",
  stomach:
    "Stomach sleepers need the least: a soft, low pillow that keeps the neck from bending back.",
};

export default function ShopPage() {
  const { position } = useParams();
  if (position !== undefined && !isPosition(position)) return <NotFoundPage />;
  return <ShopView position={position ?? "all"} />;
}

function ShopView({ position }: { position: Position | "all" }) {
  const [params, setParams] = useSearchParams();
  const sort = parseSort(params.get("sort"));
  const title =
    position === "all" ? "The pillow menu" : `Pillows for ${position} sleepers`;

  usePageMeta({
    title: position === "all" ? "Shop pillows" : title,
    description: intros[position],
  });

  const query = sort === "recommended" ? "" : `?sort=${sort}`;
  const href = (filter: PositionFilter) =>
    (filter === "all" ? "/shop" : `/shop/${filter}`) + query;

  function onSortChange(next: SortKey) {
    setParams(next === "recommended" ? {} : { sort: next }, { replace: true });
  }

  return (
    <Container className="pt-10 pb-20 lg:pt-16 lg:pb-28">
      <h1 className="text-display">{title}</h1>
      <p className="mt-6 max-w-prose text-lead text-slate">
        {intros[position]}
      </p>
      <div className="mt-12">
        <PillowMenu
          id="shop-menu"
          position={position}
          sort={sort}
          onSortChange={onSortChange}
          filter={{ mode: "links", href }}
          headingLevel={2}
        />
      </div>
    </Container>
  );
}
