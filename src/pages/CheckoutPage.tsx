import { AnimatePresence } from "motion/react";
import { useMemo } from "react";
import BagLine from "../components/bag/BagLine";
import BagSummary from "../components/bag/BagSummary";
import EmptyBag from "../components/bag/EmptyBag";
import { ButtonLink } from "../components/ui/Button";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";
import { priceBag } from "../lib/pricing";
import { useBag } from "../store/bag";

const noop = () => {};

export default function CheckoutPage() {
  usePageMeta({
    title: "Checkout",
    description:
      "Review your order. This is a demo store: no payment is taken.",
  });
  const items = useBag((state) => state.items);
  const bag = useMemo(() => priceBag(items), [items]);

  return (
    <Container className="py-12 lg:py-20">
      <h1 className="text-h2">Checkout</h1>

      <div
        role="note"
        className="mt-8 max-w-2xl rounded-card border border-brass-ink/40 bg-white px-6 py-5"
      >
        <p className="font-semibold text-navy">This is a demo store.</p>
        <p className="mt-1 text-slate">
          No payment is taken and no order is placed. Everything you see here
          lives in your browser.
        </p>
      </div>

      {bag.count === 0 ? (
        <div className="mt-10 max-w-md">
          <EmptyBag />
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
          <section aria-labelledby="order-title">
            <h2 id="order-title" className="text-h3">
              Your order
            </h2>
            <ul className="mt-6 divide-y divide-line border-t border-line pt-5">
              <AnimatePresence initial={false}>
                {bag.lines.map((line) => (
                  <BagLine key={line.key} line={line} onNavigate={noop} />
                ))}
              </AnimatePresence>
            </ul>
          </section>
          <aside
            aria-labelledby="summary-title"
            className="h-fit rounded-card bg-white p-6 shadow-lift lg:sticky lg:top-32"
          >
            <h2 id="summary-title" className="text-h3">
              Summary
            </h2>
            <div className="mt-6">
              <BagSummary bag={bag} />
            </div>
            <p className="mt-6 text-base text-slate">
              In a real store, payment would come next. Here, the journey ends:
              thanks for looking around.
            </p>
            <ButtonLink to="/shop" variant="secondary" className="mt-6 w-full">
              Back to the pillow menu
            </ButtonLink>
          </aside>
        </div>
      )}
    </Container>
  );
}
