import { StarIcon } from "../../components/icons";
import Container from "../../components/ui/Container";
import { site } from "../../config/site";
import { reviews } from "../../data/reviews";

/** Reviews: a swipeable row on small screens, three columns on large ones. */
export default function GuestBook() {
  return (
    <section
      aria-labelledby="guest-book-title"
      className="bg-stone pt-20 pb-10 lg:py-28"
    >
      <Container>
        <h2 id="guest-book-title" className="text-h2">
          Guest book
        </h2>
        {site.reviewCount && (
          <p className="mt-4 max-w-prose text-lead text-slate">
            Over {site.reviewCount}. Don’t take our word for it; take theirs.
          </p>
        )}
        {/* Focusable so keyboard users can scroll the row on small screens. */}
        <div
          role="region"
          aria-label="Guest reviews"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="mt-10 rounded-card"
        >
          <ul className="-mx-4 no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-10 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto"
              >
                <figure className="flex h-full flex-col rounded-card bg-white p-7 shadow-lift">
                  <div
                    role="img"
                    aria-label={`Rated ${review.rating} out of 5`}
                    className="flex gap-0.5 text-brass-ink"
                  >
                    {Array.from({ length: review.rating }, (_, i) => (
                      <StarIcon key={i} width={18} height={18} />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1">
                    <p className="font-display text-[1.75rem] leading-tight text-navy">
                      “{review.title}”
                    </p>
                    <p className="mt-3 text-slate">{review.body}</p>
                  </blockquote>
                  <figcaption className="mt-6 text-base font-medium text-muted">
                    {review.name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
