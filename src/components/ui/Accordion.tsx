import { AnimatePresence, m } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { duration, ease } from "../../lib/motion";
import { ChevronDownIcon } from "../icons";

type Item = { id: string; title: string; content: ReactNode };

type Props = { items: Item[]; headingLevel?: 2 | 3; className?: string };

export default function Accordion({
  items,
  headingLevel = 3,
  className,
}: Props) {
  const baseId = useId();
  const [open, setOpen] = useState<string[]>([]);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  const toggle = (id: string) =>
    setOpen((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );

  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id} id={item.id}>
            <Heading className="font-sans text-base">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-lg font-medium text-navy"
              >
                {item.title}
                <ChevronDownIcon
                  className={cn(
                    "shrink-0 transition-transform duration-300",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </Heading>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: duration.base, ease }}
                  className="overflow-hidden"
                >
                  <div className="max-w-prose pb-6 text-slate">
                    {item.content}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
