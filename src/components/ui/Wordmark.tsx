import { Link } from "react-router";
import { cn } from "../../lib/cn";

type Props = {
  tone?: "navy" | "linen";
  className?: string;
  onClick?: () => void;
};

/** Serif "Kerim" with a small "Pillows", linking home. */
export default function Wordmark({ tone = "navy", className, onClick }: Props) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-baseline gap-1.5 rounded-sm",
        tone === "navy" ? "text-navy" : "text-linen",
        className,
      )}
    >
      <span className="font-display text-[2.125rem] leading-none">Kerim</span>{" "}
      <span
        className={cn(
          "text-sm font-medium",
          tone === "navy" ? "text-brass-ink" : "text-brass",
        )}
      >
        Pillows
      </span>
    </Link>
  );
}
