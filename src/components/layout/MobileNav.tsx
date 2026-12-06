import { useId } from "react";
import { NavLink } from "react-router";
import { isPlaceholder, nav, site } from "../../config/site";
import { cn } from "../../lib/cn";
import { useUI } from "../../store/ui";
import Sheet from "../ui/Sheet";

/** Full-height navigation sheet for small screens. */
export default function MobileNav() {
  const titleId = useId();
  const open = useUI((state) => state.overlay === "nav");
  const close = useUI((state) => state.close);

  return (
    <Sheet
      open={open}
      onClose={close}
      labelledBy={titleId}
      id="mobile-nav"
      header={
        <h2
          id={titleId}
          className="font-sans text-base font-semibold text-navy"
        >
          Menu
        </h2>
      }
    >
      <nav aria-labelledby={titleId} className="px-6 py-6">
        <ul className="space-y-1">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={close}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-14 items-center font-display text-[2.25rem] leading-none text-navy",
                    isActive && "text-brass-ink",
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-1 border-t border-line pt-6">
          <li>
            <NavLink
              to="/about"
              onClick={close}
              className="flex min-h-11 items-center text-lg text-navy"
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/help#contact"
              onClick={close}
              className="flex min-h-11 items-center text-lg text-navy"
            >
              Contact
            </NavLink>
          </li>
        </ul>
        <p className="mt-6 text-base text-muted">
          {isPlaceholder(site.phone) ? (
            site.phone
          ) : (
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          )}
          <br />
          {isPlaceholder(site.email) ? (
            site.email
          ) : (
            <a href={`mailto:${site.email}`}>{site.email}</a>
          )}
        </p>
      </nav>
    </Sheet>
  );
}
