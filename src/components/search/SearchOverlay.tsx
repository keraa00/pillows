import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router";
import { bestForLabel, products, type Product } from "../../data/products";
import { cn } from "../../lib/cn";
import { formatPrice, pluralize } from "../../lib/format";
import { searchProducts } from "../../lib/search";
import { useUI } from "../../store/ui";
import { CloseIcon, SearchIcon } from "../icons";
import ProductTile from "../product/ProductTile";
import { IconButton } from "../ui/Button";
import Overlay from "../ui/Overlay";

/**
 * Search as a combobox: typing filters, arrow keys move the highlighted result
 * (aria-activedescendant), Enter opens it, Escape closes.
 */
export default function SearchOverlay() {
  const open = useUI((state) => state.overlay === "search");
  const closeOverlay = useUI((state) => state.close);
  const navigate = useNavigate();
  const titleId = useId();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(
    () =>
      query.trim()
        ? searchProducts(query, products).map((result) => result.product)
        : products,
    [query],
  );
  const optionId = (product: Product) => `${listId}-${product.slug}`;
  const activeProduct = results[active];

  function close() {
    setQuery("");
    setActive(0);
    closeOverlay();
  }

  function choose(product: Product) {
    close();
    navigate(`/product/${product.slug}`);
  }

  function move(to: number) {
    const next = Math.max(0, Math.min(results.length - 1, to));
    setActive(next);
    const product = results[next];
    if (product)
      document
        .getElementById(optionId(product))
        ?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") move(active + 1);
    else if (event.key === "ArrowUp") move(active - 1);
    else if (event.key === "Enter" && activeProduct) choose(activeProduct);
    else return;
    event.preventDefault();
  }

  return (
    <Overlay
      open={open}
      onClose={close}
      labelledBy={titleId}
      side="top"
      initialFocusRef={input}
    >
      <h2 id={titleId} className="sr-only">
        Search pillows
      </h2>
      <div className="flex items-center gap-3 border-b border-line py-2 pr-2 pl-5 focus-within:bg-white">
        <SearchIcon className="shrink-0 text-muted" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            activeProduct ? optionId(activeProduct) : undefined
          }
          aria-label="Search pillows by name or fill"
          placeholder="Search by name or fill"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="min-h-14 min-w-0 flex-1 bg-transparent text-xl text-navy outline-none placeholder:text-muted"
        />
        <IconButton label="Close search" onClick={close}>
          <CloseIcon />
        </IconButton>
      </div>

      <div className="overflow-y-auto overscroll-contain px-2 py-3">
        <p aria-live="polite" className="px-3 pb-2 text-sm text-muted">
          {query.trim()
            ? `${pluralize(results.length, "result")} for “${query.trim()}”`
            : "All pillows"}
        </p>
        {results.length > 0 ? (
          <ul id={listId} role="listbox" aria-label="Pillows">
            {results.map((product, index) => (
              // Keyboard selection happens in the input (aria-activedescendant); clicks land here.
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events
              <li
                key={product.slug}
                id={optionId(product)}
                role="option"
                aria-selected={index === active}
                onMouseMove={() => setActive(index)}
                onClick={() => choose(product)}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-xl px-3 py-2",
                  index === active && "bg-stone",
                )}
              >
                <ProductTile
                  product={product}
                  sizes="56px"
                  alt=""
                  className="w-14 shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl leading-tight text-navy">
                    {product.name}
                  </p>
                  <p className="text-sm text-muted">
                    {product.fill} · {bestForLabel(product)}
                  </p>
                </div>
                <p className="hidden text-base text-navy sm:block">
                  {formatPrice(product.price)}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-3 pt-2 pb-6">
            <p className="text-lg text-navy">No pillows match that.</p>
            <p className="mt-1 text-slate">
              Try “firm”, “down” or “alternative”, or{" "}
              <Link
                to="/finder"
                onClick={close}
                className="font-medium text-navy underline underline-offset-4"
              >
                ask the pillow concierge
              </Link>
              .
            </p>
          </div>
        )}
        <p className="hidden px-3 pt-3 text-sm text-muted sm:block">
          ↑ ↓ to move · Enter to open · Esc to close
        </p>
      </div>
    </Overlay>
  );
}
