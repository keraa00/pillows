import { NavLink } from "react-router";
import { nav, site } from "../../config/site";
import { useHeaderCollapsed } from "../../hooks/useHeaderCollapsed";
import { cn } from "../../lib/cn";
import { useUI } from "../../store/ui";
import BagButton from "../bag/BagButton";
import { MenuIcon, SearchIcon, StarIcon, UserIcon } from "../icons";
import { IconButton } from "../ui/Button";
import Container from "../ui/Container";
import Wordmark from "../ui/Wordmark";

/**
 * Fixed header: navy promo bar over the main bar. Scrolling down tucks the promo
 * bar away and tightens the main bar; scrolling up brings both back. Only
 * transforms move, so nothing on the page shifts.
 */
export default function Header() {
  const collapsed = useHeaderCollapsed();
  const overlay = useUI((state) => state.overlay);
  const open = useUI((state) => state.open);
  const showToast = useUI((state) => state.showToast);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-hotel",
          collapsed && "-translate-y-12",
        )}
      >
        <div className="surface-navy">
          <Container className="flex h-10 items-center justify-center text-sm sm:justify-between">
            <p>
              <span className="sm:hidden">{site.promo.short}</span>
              <span className="hidden sm:inline">{site.promo.long}</span>
            </p>
            {site.ownership && (
              <p className="hidden items-center gap-2 sm:flex">
                <StarIcon width={14} height={14} className="text-brass" />
                {site.ownership}
              </p>
            )}
          </Container>
        </div>

        <div className="border-b border-line bg-linen/95 backdrop-blur-sm">
          <Container className="flex h-[72px] items-center gap-1 pt-2">
            <IconButton
              label="Menu"
              aria-expanded={overlay === "nav"}
              aria-controls="mobile-nav"
              onClick={() => open("nav")}
              className="-ml-2.5 lg:hidden"
            >
              <MenuIcon />
            </IconButton>

            <Wordmark
              className={cn(
                "origin-left transition-transform duration-300 ease-hotel",
                collapsed && "scale-90",
              )}
            />

            <nav aria-label="Main" className="ml-auto hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          "inline-flex min-h-11 items-center rounded-full px-3.5 text-base font-medium text-navy transition hover:bg-stone",
                          isActive &&
                            "underline decoration-brass-ink decoration-2 underline-offset-8",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-0.5 lg:ml-6">
              <IconButton
                label="Search"
                aria-keyshortcuts="/"
                onClick={() => open("search")}
              >
                <SearchIcon />
              </IconButton>
              <IconButton
                label="Account"
                onClick={() =>
                  showToast("Accounts aren’t part of this demo store.")
                }
              >
                <UserIcon />
              </IconButton>
              <BagButton />
            </div>
          </Container>
        </div>
      </header>
      {/* Reserves the header's height so content never sits underneath it. */}
      <div aria-hidden="true" className="h-(--header-h)" />
    </>
  );
}
