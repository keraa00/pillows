import { useId, useMemo } from "react";
import {
  POSITIONS,
  positionLabels,
  products,
  type Position,
} from "../../data/products";
import { useAddToBag } from "../../hooks/useAddToBag";
import { pluralize } from "../../lib/format";
import {
  menuProducts,
  SORT_OPTIONS,
  type PositionFilter,
  type SortKey,
} from "../../lib/menu";
import { ChevronDownIcon } from "../icons";
import SegmentedControl from "../ui/SegmentedControl";
import MenuCards from "./MenuCards";
import MenuTable from "./MenuTable";

type Filter =
  | { mode: "links"; href: (position: PositionFilter) => string }
  | { mode: "buttons"; onChange: (position: PositionFilter) => void };

type Props = {
  position: PositionFilter;
  sort: SortKey;
  onSortChange: (sort: SortKey) => void;
  /** Links on the shop page (the filter is the URL); toggle buttons elsewhere. */
  filter: Filter;
  /** Unique per menu on a page; keeps the sliding pill and ids apart. */
  id: string;
  /** Heading level of the product names in the small-screen cards. */
  headingLevel: 2 | 3;
};

/** The comparison table: filter by position, sort, add to bag. */
export default function PillowMenu({
  position,
  sort,
  onSortChange,
  filter,
  id,
  headingLevel,
}: Props) {
  const selectId = useId();
  const addToBag = useAddToBag();
  const list = useMemo(
    () => menuProducts(products, position, sort),
    [position, sort],
  );

  const options = (["all", ...POSITIONS] as PositionFilter[]).map((value) => ({
    value,
    label: value === "all" ? "All" : positionLabels[value as Position],
    href: filter.mode === "links" ? filter.href(value) : undefined,
  }));

  const who = position === "all" ? "every sleeper" : `${position} sleepers`;
  const sortedBy = SORT_OPTIONS.find(
    (option) => option.value === sort,
  )?.label.toLowerCase();
  const summary = `${pluralize(list.length, "pillow")} for ${who}${sort === "recommended" ? "" : `, sorted by ${sortedBy}`}.`;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <SegmentedControl
          label="Filter by sleep position"
          options={options}
          value={position}
          layoutId={`${id}-position`}
          onChange={filter.mode === "buttons" ? filter.onChange : undefined}
          className="self-start"
        />
        <div className="flex items-center gap-3">
          <label htmlFor={selectId} className="text-base text-slate">
            Sort by
          </label>
          <div className="relative">
            <select
              id={selectId}
              value={sort}
              onChange={(event) => onSortChange(event.target.value as SortKey)}
              className="min-h-11 cursor-pointer appearance-none rounded-full border border-line bg-white py-2 pr-11 pl-5 text-base text-navy transition hover:border-navy"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              width={18}
              height={18}
              className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-navy"
            />
          </div>
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-base text-muted">
        {summary}
      </p>

      <MenuTable
        products={list}
        onAdd={addToBag}
        caption={`Pillow menu: ${summary}`}
      />
      <MenuCards products={list} onAdd={addToBag} headingLevel={headingLevel} />
    </div>
  );
}
