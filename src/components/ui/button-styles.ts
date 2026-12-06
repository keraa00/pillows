import { cn } from "../../lib/cn";

export type ButtonVariant =
  "primary" | "secondary" | "ghost" | "brass" | "outline-light";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const base =
  "inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-medium transition duration-200 ease-hotel active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-linen hover:bg-navy-soft",
  secondary: "border border-navy text-navy hover:bg-navy hover:text-linen",
  ghost: "text-navy hover:bg-stone",
  // For use on navy surfaces only.
  brass: "bg-brass text-navy hover:bg-linen",
  "outline-light":
    "border border-linen/45 text-linen hover:border-linen hover:bg-linen/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-base",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-8 text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleProps = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
