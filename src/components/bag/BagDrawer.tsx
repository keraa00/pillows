import { AnimatePresence } from "motion/react";
import { useMemo } from "react";
import { priceBag } from "../../lib/pricing";
import { useBag } from "../../store/bag";
import { useUI } from "../../store/ui";
import { ButtonLink } from "../ui/Button";
import Drawer from "../ui/Drawer";
import BagLine from "./BagLine";
import BagSummary from "./BagSummary";
import EmptyBag from "./EmptyBag";

const bagButton = () => document.getElementById("bag-button");

export default function BagDrawer() {
  const open = useUI((state) => state.overlay === "bag");
  const close = useUI((state) => state.close);
  const items = useBag((state) => state.items);
  const bag = useMemo(() => priceBag(items), [items]);

  return (
    <Drawer
      open={open}
      onClose={close}
      returnFocusTo={bagButton}
      title={bag.count ? `Your bag (${bag.count})` : "Your bag"}
      footer={
        bag.count > 0 && (
          <>
            <BagSummary bag={bag} />
            <ButtonLink
              to="/checkout"
              onClick={close}
              size="lg"
              className="mt-5 w-full"
            >
              Check out
            </ButtonLink>
            <p className="mt-3 text-center text-sm text-muted">
              Free returns and exchanges for 90 days.
            </p>
          </>
        )
      }
    >
      {bag.count === 0 ? (
        <EmptyBag onNavigate={close} />
      ) : (
        <ul className="divide-y divide-line">
          <AnimatePresence initial={false}>
            {bag.lines.map((line) => (
              <BagLine key={line.key} line={line} onNavigate={close} />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Drawer>
  );
}
