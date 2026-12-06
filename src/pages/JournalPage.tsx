import NewsletterForm from "../components/layout/NewsletterForm";
import { ButtonLink } from "../components/ui/Button";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";

export default function JournalPage() {
  usePageMeta({
    title: "Journal",
    description:
      "Notes on sleep, pillows and making a bed like a good hotel does. First stories soon.",
  });

  return (
    <Container className="pt-10 pb-20 lg:pt-16 lg:pb-28">
      <p className="text-lg font-medium text-brass-ink">First stories soon</p>
      <h1 className="mt-4 max-w-4xl text-display">Journal</h1>
      <p className="mt-6 max-w-prose text-lead text-slate">
        Notes on sleep, pillows, and making a bed the way a good hotel does.
        We’re writing the first ones now. Leave your email and we’ll send them
        over when they’re ready.
      </p>
      <div className="mt-10 max-w-md">
        <NewsletterForm />
      </div>
      <div className="mt-16 flex flex-wrap gap-3 border-t border-line pt-10">
        <ButtonLink to="/finder" variant="secondary">
          Find my pillow
        </ButtonLink>
        <ButtonLink to="/shop" variant="ghost">
          See the pillow menu
        </ButtonLink>
      </div>
    </Container>
  );
}
