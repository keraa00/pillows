import {
  MoonIcon,
  ReturnIcon,
  TagIcon,
  TruckIcon,
} from "../../components/icons";
import Container from "../../components/ui/Container";

const promises = [
  { icon: MoonIcon, label: "30-night sleep better guarantee" },
  { icon: TruckIcon, label: "Fast delivery" },
  { icon: ReturnIcon, label: "Free returns and exchanges" },
  { icon: TagIcon, label: "Low price guarantee" },
];

export default function Promises() {
  return (
    <section
      aria-label="Our promises"
      className="border-y border-line bg-stone"
    >
      <Container>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-base font-medium text-navy"
            >
              <Icon className="shrink-0 text-brass-ink" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
