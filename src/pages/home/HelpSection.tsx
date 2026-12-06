import { Link } from "react-router";
import { ChatIcon, ExchangeIcon, ShieldIcon } from "../../components/icons";
import Container from "../../components/ui/Container";

const items = [
  {
    icon: ChatIcon,
    title: "Talk to a bedding expert",
    body: "Tell us how you sleep, what you’ve tried and what kept you up. We’ll recommend a pillow.",
    link: { label: "Get in touch", to: "/help#contact" },
  },
  {
    icon: ShieldIcon,
    title: "Sleep better guarantee",
    body: "Sleep on it for 30 nights. If it isn’t helping, we’ll find you one that does.",
    link: { label: "How it works", to: "/help#guarantee" },
  },
  {
    icon: ExchangeIcon,
    title: "90 days, three free exchanges",
    body: "Plenty of time to find the right pillow, and three exchanges on us while you do.",
    link: { label: "Returns and exchanges", to: "/help#returns" },
  },
];

export default function HelpSection() {
  return (
    <section aria-labelledby="help-title" className="py-20 lg:py-28">
      <Container>
        <h2 id="help-title" className="text-h2">
          We’re here to help
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {items.map(({ icon: Icon, title, body, link }) => (
            <li key={title} className="border-t border-line pt-6">
              <Icon width={28} height={28} className="text-brass-ink" />
              <h3 className="mt-4 text-h3">{title}</h3>
              <p className="mt-2 text-slate">{body}</p>
              <Link
                to={link.to}
                className="mt-3 inline-flex min-h-11 items-center font-medium text-navy underline decoration-brass-ink decoration-2 underline-offset-6 transition hover:decoration-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
