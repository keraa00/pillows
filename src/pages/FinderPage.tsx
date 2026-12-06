import { useState } from "react";
import { useSearchParams } from "react-router";
import Concierge from "../components/concierge/Concierge";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  parseFinderParams,
  toFinderParams,
  type FinderAnswers,
} from "../lib/finder";

/** The concierge, full screen. Answers live in the URL so a result can be shared. */
export default function FinderPage() {
  usePageMeta({
    title: "Pillow finder",
    description:
      "Three questions, one pillow: the concierge picks the right pillow for the way you sleep.",
  });
  const [params, setParams] = useSearchParams();
  const [initialAnswers] = useState(() => parseFinderParams(params));

  const onAnswersChange = (answers: FinderAnswers) =>
    setParams(toFinderParams(answers), { replace: true });

  return (
    <div className="bg-stone py-8 sm:py-12 lg:py-16">
      <Container className="max-w-3xl">
        <section
          aria-labelledby="finder-title"
          className="rounded-arch surface-navy px-5 pt-24 pb-10 shadow-panel sm:px-12 sm:pt-32 sm:pb-14"
        >
          <h1 id="finder-title" className="text-center text-display text-linen">
            Pillow concierge
          </h1>
          <p className="mx-auto mt-5 max-w-md text-center text-lead text-linen/80">
            Three questions. One pillow, chosen for the way you sleep.
          </p>
          <div className="mt-10">
            <Concierge
              variant="page"
              initialAnswers={initialAnswers}
              onAnswersChange={onAnswersChange}
            />
          </div>
        </section>
      </Container>
    </div>
  );
}
