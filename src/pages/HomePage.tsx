import CategoryTiles from "../components/CategoryTiles";
import Container from "../components/ui/Container";
import { usePageMeta } from "../hooks/usePageMeta";
import GuestBook from "./home/GuestBook";
import HelpSection from "./home/HelpSection";
import Hero from "./home/Hero";
import MenuSection from "./home/MenuSection";
import Promises from "./home/Promises";

export default function HomePage() {
  usePageMeta();
  return (
    <>
      <Hero />
      <Promises />
      <MenuSection />
      <section aria-labelledby="collections-title" className="pb-20 lg:pb-28">
        <Container>
          <h2 id="collections-title" className="text-h2">
            The collections
          </h2>
          <div className="mt-10">
            <CategoryTiles />
          </div>
        </Container>
      </section>
      <GuestBook />
      <HelpSection />
    </>
  );
}
