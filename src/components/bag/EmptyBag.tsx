import { ButtonLink } from "../ui/Button";

export default function EmptyBag({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="py-6 text-center">
      <p className="font-display text-[2rem] leading-tight text-navy">
        Your bag is empty.
      </p>
      <p className="mx-auto mt-3 max-w-xs text-slate">
        Not sure where to start? The concierge asks three questions and picks a
        pillow for you.
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <ButtonLink to="/finder" onClick={onNavigate}>
          Find my pillow
        </ButtonLink>
        <ButtonLink to="/shop" variant="secondary" onClick={onNavigate}>
          See the pillow menu
        </ButtonLink>
      </div>
    </div>
  );
}
