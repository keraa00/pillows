import type { ComponentPropsWithRef } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/cn";
import { buttonClasses, type ButtonStyleProps } from "./button-styles";

type ButtonProps = Omit<ComponentPropsWithRef<"button">, "className"> &
  ButtonStyleProps;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}

type ButtonLinkProps = Omit<ComponentPropsWithRef<typeof Link>, "className"> &
  ButtonStyleProps;

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props} />
  );
}

type IconButtonProps = ComponentPropsWithRef<"button"> & { label: string };

/** A 44×44 round button whose only content is an icon, so it needs a label. */
export function IconButton({
  label,
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "inline-grid size-11 cursor-pointer place-items-center rounded-full text-navy transition hover:bg-stone active:scale-95",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
