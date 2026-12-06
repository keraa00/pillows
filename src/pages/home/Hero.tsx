import { Link } from "react-router";
import Concierge from "../../components/concierge/Concierge";
import { ArrowRightIcon } from "../../components/icons";
import Container from "../../components/ui/Container";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 pt-8 pb-14 sm:pt-12 lg:grid-cols-[1fr_minmax(0,540px)] lg:gap-16 lg:pt-16 lg:pb-24">
        <div>
          <p className="text-lg font-medium text-brass-ink">
            Hotel-quality pillows
          </p>
          <h1 id="hero-title" className="mt-4 text-display">
            Sleep like you’re still checked in.
          </h1>
          <p className="mt-6 max-w-prose text-lead text-slate">
            Six pillows, each made for a way of sleeping and filled the way good
            hotels fill theirs. Tell the concierge how you sleep and it will
            pick one for you.
          </p>
          <Link
            to="#pillow-menu"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-lg font-medium text-navy underline decoration-brass-ink decoration-2 underline-offset-8 transition hover:decoration-navy"
          >
            See the pillow menu
            <ArrowRightIcon width={20} height={20} />
          </Link>
        </div>

        <section
          aria-labelledby="concierge-title"
          className="rounded-arch surface-navy px-5 pt-20 pb-8 shadow-panel sm:px-10 sm:pt-24 sm:pb-10"
        >
          <h2
            id="concierge-title"
            className="text-center text-[1.75rem] leading-none text-brass"
          >
            Pillow concierge
          </h2>
          <div className="mt-6">
            <Concierge variant="panel" />
          </div>
        </section>
      </Container>
    </section>
  );
}
