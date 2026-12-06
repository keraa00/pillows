import { useState } from "react";
import { Link } from "react-router";
import { ArrowRightIcon } from "../../components/icons";
import PillowMenu from "../../components/menu/PillowMenu";
import Container from "../../components/ui/Container";
import type { PositionFilter, SortKey } from "../../lib/menu";

export default function MenuSection() {
  const [position, setPosition] = useState<PositionFilter>("all");
  const [sort, setSort] = useState<SortKey>("recommended");

  return (
    <section
      id="pillow-menu"
      aria-labelledby="menu-title"
      className="py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="menu-title" className="text-h2">
              The pillow menu
            </h2>
            <p className="mt-4 max-w-prose text-lead text-slate">
              All six pillows, side by side, the way a good hotel lays out its
              pillow menu.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-navy underline decoration-brass-ink decoration-2 underline-offset-6 transition hover:decoration-navy"
          >
            Open the full menu
            <ArrowRightIcon width={18} height={18} />
          </Link>
        </div>
        <div className="mt-10">
          <PillowMenu
            id="home-menu"
            position={position}
            sort={sort}
            onSortChange={setSort}
            filter={{ mode: "buttons", onChange: setPosition }}
            headingLevel={3}
          />
        </div>
      </Container>
    </section>
  );
}
