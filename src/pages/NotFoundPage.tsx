import { ButtonLink } from "../components/ui/Button";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFoundPage() {
  usePageMeta({
    title: "Page not found",
    description: "This page doesn’t exist.",
    noindex: true,
  });
  return (
    <Container className="py-20 lg:py-32">
      <p className="text-lg font-medium text-brass-ink">Page not found</p>
      <h1 className="mt-4 max-w-3xl text-display">
        This page has checked out.
      </h1>
      <p className="mt-6 max-w-prose text-lead text-slate">
        The link may be old, or the address may have a typo. The pillows are all
        still here.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink to="/">Back to the home page</ButtonLink>
        <ButtonLink to="/shop" variant="secondary">
          See the pillow menu
        </ButtonLink>
      </div>
    </Container>
  );
}
