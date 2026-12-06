import { Link } from "react-router";
import { site } from "../../config/site";
import Container from "../ui/Container";
import Wordmark from "../ui/Wordmark";
import NewsletterForm from "./NewsletterForm";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All pillows", to: "/shop" },
      { label: "Back sleepers", to: "/shop/back" },
      { label: "Side sleepers", to: "/shop/side" },
      { label: "Stomach sleepers", to: "/shop/stomach" },
      { label: "Pillow finder", to: "/finder" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact us", to: "/help#contact" },
      { label: "Shipping", to: "/help#shipping" },
      { label: "Returns and exchanges", to: "/help#returns" },
      { label: "Sleep better guarantee", to: "/help#guarantee" },
      { label: "Questions", to: "/help#questions" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our story", to: "/about" },
      { label: "Hotel collections", to: "/collections" },
      { label: "Journal", to: "/journal" },
    ],
  },
];

function Contact({ value, href }: { value: string; href: string }) {
  return (
    <a href={href} className="underline underline-offset-4 hover:text-linen">
      {value}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="surface-navy">
      <Container className="grid gap-14 py-16 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:py-20">
        <section aria-labelledby="newsletter-title">
          <h2
            id="newsletter-title"
            className="text-[2.75rem] leading-none text-linen"
          >
            Pillow talk
          </h2>
          <p className="mt-4 max-w-md text-linen/80">
            New pillows, care tips and the occasional offer. Once a month at
            most.
          </p>
          <div className="mt-6 max-w-md">
            <NewsletterForm tone="navy" />
          </div>
        </section>

        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-labelledby={`footer-${column.title}`}>
              <h2
                id={`footer-${column.title}`}
                className="font-sans text-base font-semibold text-brass"
              >
                {column.title}
              </h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-11 items-center text-linen/85 transition hover:text-linen"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <div className="border-t border-linen/15">
        <Container className="flex flex-col gap-4 py-8 text-base text-linen/75 md:flex-row md:items-center md:justify-between">
          <Wordmark tone="linen" />
          {(site.phone || site.email) && (
            <p className="flex flex-col gap-1 sm:flex-row sm:gap-6">
              {site.phone && (
                <Contact value={site.phone} href={`tel:${site.phone}`} />
              )}
              {site.email && (
                <Contact value={site.email} href={`mailto:${site.email}`} />
              )}
            </p>
          )}
          <p>
            © {new Date().getFullYear()} {site.name}. A demo store: no real
            orders are taken.
          </p>
        </Container>
      </div>
    </footer>
  );
}
