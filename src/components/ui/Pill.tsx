import { cn } from "../../lib/cn";

type Option<T extends string> = { value: T; label: string; detail?: string };

type Props<T extends string> = {
  name: string;
  legend: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Native radio group drawn as pills, so arrow keys and form semantics come for free. */
export function PillRadioGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  className,
}: Props<T>) {
  return (
    <fieldset className={className}>
      <legend className="mb-3 text-base font-medium text-navy">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "flex min-h-12 flex-col items-center justify-center rounded-full border border-line bg-white px-5 py-1.5 text-center text-base leading-tight text-navy transition",
                "peer-checked:border-navy peer-checked:bg-navy peer-checked:text-linen hover:border-navy",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--focus-ring)",
              )}
            >
              <span className="font-medium">{option.label}</span>
              {option.detail && (
                <span className="text-sm opacity-80">{option.detail}</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
