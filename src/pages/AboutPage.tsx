import { images } from "../assets/images";
import { ButtonLink } from "../components/ui/Button";
import Container from "../components/ui/Container";
import ResponsiveImage from "../components/ui/ResponsiveImage";
import { site } from "../config/site";
import { usePageMeta } from "../hooks/usePageMeta";

const values = [
  {
    title: "Chosen for how you sleep",
    body: "Every pillow on the menu is made for a sleeping position, so you choose by how you sleep, not by thread count.",
  },
  {
    title: "Filled the way hotels fill them",
    body: "Generous, even fill that holds its loft night after night, in plain cotton shells with a piped edge.",
  },
  {
    title: "Easy to change your mind",
    body: "Thirty nights to decide, 90 days to return, and three free exchanges while you find the one.",
  },
];

export default function AboutPage() {
  usePageMeta({
    title: "Our story",
    description: `Why ${site.name} exists: hotel-quality pillows, chosen for how you sleep.`,
  });

  return (
    <>
      <Container className="pt-10 lg:pt-16">
        <p className="text-lg font-medium text-brass-ink">Our story</p>
        <h1 className="mt-4 max-w-4xl text-display">
          A hotel bed, without the checkout time.
        </h1>
      </Container>

      <Container className="mt-12">
        <ResponsiveImage
          image={images.bedroomWide}
          alt="A woman asleep on her side in a white bed with plump pillows"
          sizes="(min-width: 1280px) 1200px, 100vw"
          priority
          className="overflow-hidden rounded-card"
          imgClassName="aspect-[12/5] object-cover object-right"
        />
      </Container>

      <Container className="grid gap-16 py-20 lg:grid-cols-2 lg:py-28">
        <div className="max-w-prose space-y-5 text-lead text-slate">
          <p>
            {site.name} started with a simple question: why does a hotel bed
            feel better than the one at home? Mostly, it’s the pillows. Good
            hotels choose them for how their guests sleep, keep a few kinds on
            hand, and replace them before they go flat.
          </p>
          <p>
            We do the same, at home prices. Six pillows, each made for a way of
            sleeping, and a concierge that asks three questions instead of
            handing you a wall of filters.
          </p>
          {site.ownership && (
            <p>
              {site.name} is a {site.ownership.toLowerCase()}.
            </p>
          )}
        </div>
        <section aria-labelledby="values-title">
          <h2 id="values-title" className="text-h2">
            What we care about
          </h2>
          <ul className="mt-8 space-y-8">
            {values.map((value) => (
              <li key={value.title} className="border-t border-line pt-6">
                <h3 className="text-h3">{value.title}</h3>
                <p className="mt-2 text-slate">{value.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Container className="pb-20 lg:pb-28">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/finder" size="lg">
            Find my pillow
          </ButtonLink>
          <ButtonLink to="/shop" variant="secondary" size="lg">
            See the pillow menu
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
