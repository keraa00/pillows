import CategoryTiles from "../components/CategoryTiles";
import NewsletterForm from "../components/layout/NewsletterForm";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";

export default function CollectionsPage() {
  usePageMeta({
    title: "Hotel collections",
    description: "Pillows now; sheets, duvet covers and comforters on the way.",
  });

  return (
    <Container className="pt-10 pb-20 lg:pt-16 lg:pb-28">
      <h1 className="text-display">Hotel collections</h1>
      <p className="mt-6 max-w-prose text-lead text-slate">
        Everything a well-made hotel bed needs. Pillows are here now; sheets,
        duvet covers and comforters are on their way.
      </p>
      <div className="mt-14">
        <CategoryTiles headingLevel={2} />
      </div>
      <section
        aria-labelledby="notify-title"
        className="mt-20 max-w-xl rounded-card bg-stone p-8"
      >
        <h2 id="notify-title" className="text-h3">
          Hear when they arrive
        </h2>
        <p className="mt-2 text-slate">
          One email when sheets and comforters are ready. Nothing else.
        </p>
        <div className="mt-6">
          <NewsletterForm />
        </div>
      </section>
    </Container>
  );
}
