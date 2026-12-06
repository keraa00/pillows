import type { ReactNode } from "react";
import { Link } from "react-router";
import Accordion from "../components/ui/Accordion";
import { ButtonLink } from "../components/ui/Button";
import Container from "../components/ui/Container";
import { site } from "../config/site";
import { usePageMeta } from "../hooks/usePageMeta";

const sections = [
  { id: "contact", label: "Talk to a bedding expert" },
  { id: "shipping", label: "Shipping" },
  { id: "returns", label: "Returns and exchanges" },
  { id: "guarantee", label: "Sleep better guarantee" },
  { id: "questions", label: "Questions" },
];

const questions = [
  {
    id: "which-pillow",
    title: "How do I choose between two pillows?",
    content:
      "Start with how you fall asleep. Side sleepers need the most loft, stomach sleepers the least, back sleepers sit in between. If you move around, the Soft and Firm Pair lets you switch.",
  },
  {
    id: "multi-buy",
    title: "How does the multi-buy discount work?",
    content:
      "Buy two of the same pillow and save 5%; buy four and save 10%. Sizes count together, so a Standard and a King of the same pillow make two. The discount is worked out per pillow in your bag.",
  },
  {
    id: "allergies",
    title: "I’m allergic to feathers. What should I get?",
    content:
      "The Eco Down Alternative: it has no feathers or down, it’s hypoallergenic, and it goes in the washing machine.",
  },
  {
    id: "flat",
    title: "My pillow has gone flat. Can I fix it?",
    content:
      "Down recovers with a good fluff and a low tumble dry with two tennis balls. If it still won’t recover, it may be time for a new one; hotels replace theirs every year or two.",
  },
  {
    id: "demo",
    title: "Can I actually order?",
    content:
      "Not here. This is a demo store: you can fill a bag and see the checkout, but no payment is taken.",
  },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-h2">
        {title}
      </h2>
      <div className="mt-6 max-w-prose space-y-4 text-lead text-slate">
        {children}
      </div>
    </section>
  );
}

function ContactDetail({ value, href }: { value: string; href: string }) {
  return (
    <a
      href={href}
      className="font-medium text-navy underline underline-offset-4"
    >
      {value}
    </a>
  );
}

export default function HelpPage() {
  usePageMeta({
    title: "Help",
    description:
      "Contact a bedding expert, and read about shipping, returns, exchanges and the sleep better guarantee.",
  });

  return (
    <Container className="pt-10 pb-20 lg:pt-16 lg:pb-28">
      <h1 className="text-display">Help</h1>
      <p className="mt-6 max-w-prose text-lead text-slate">
        Questions about a pillow, an order or a return. If you can’t find the
        answer here, ask us.
      </p>

      <div className="mt-14 grid gap-14 lg:grid-cols-[240px_1fr] lg:gap-20">
        <nav
          aria-label="On this page"
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <ul className="flex flex-wrap gap-x-5 lg:block">
            {sections.map((section) => (
              <li key={section.id}>
                <Link
                  to={`#${section.id}`}
                  className="inline-flex min-h-11 items-center text-base text-navy underline-offset-4 hover:underline"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          <Section id="contact" title="Talk to a bedding expert">
            <p>
              Tell us how you sleep, what you’ve tried and what kept you up, and
              we’ll recommend a pillow.
            </p>
            {(site.phone || site.email) && (
              <p>
                {site.phone && (
                  <>
                    Call{" "}
                    <ContactDetail
                      value={site.phone}
                      href={`tel:${site.phone}`}
                    />
                  </>
                )}
                {site.phone && site.email && " or write to "}
                {!site.phone && "Write to "}
                {site.email && (
                  <ContactDetail
                    value={site.email}
                    href={`mailto:${site.email}`}
                  />
                )}
                .
              </p>
            )}
            <div className="pt-2">
              <ButtonLink to="/finder">
                {site.phone || site.email
                  ? "Or ask the pillow concierge"
                  : "Ask the pillow concierge"}
              </ButtonLink>
            </div>
          </Section>

          <Section id="shipping" title="Shipping">
            <p>Orders are packed with care and sent out quickly.</p>
          </Section>

          <Section id="returns" title="Returns and exchanges">
            <p>
              Returns and exchanges are free. You have 90 days from delivery and
              up to three free exchanges to find the pillow that suits you.
            </p>
          </Section>

          <Section id="guarantee" title="Sleep better guarantee">
            <p>
              Sleep on your pillow for 30 nights. If it isn’t helping you sleep
              better, tell us and we’ll find you one that does.
            </p>
          </Section>

          <section id="questions" aria-labelledby="questions-title">
            <h2 id="questions-title" className="text-h2">
              Questions
            </h2>
            <Accordion
              className="mt-8"
              items={questions.map((q) => ({
                ...q,
                content: <p>{q.content}</p>,
              }))}
            />
          </section>
        </div>
      </div>
    </Container>
  );
}
