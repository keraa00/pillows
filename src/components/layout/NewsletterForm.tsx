import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(value: string) {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL.test(value.trim()))
    return "Enter an email address like name@example.com.";
  return null;
}

type Props = { tone?: "navy" | "light" };

/** Newsletter sign-up with inline validation. Nothing is sent: this is a demo store. */
export default function NewsletterForm({ tone = "light" }: Props) {
  const inputId = useId();
  const errorId = useId();
  const input = useRef<HTMLInputElement>(null);
  const success = useRef<HTMLParagraphElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) success.current?.focus();
  }, [done]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const problem = validate(email);
    setTouched(true);
    setError(problem);
    if (problem) {
      input.current?.focus();
      return;
    }
    setDone(true);
  }

  const onNavy = tone === "navy";

  if (done) {
    return (
      <p
        ref={success}
        tabIndex={-1}
        role="status"
        className={cn(
          "rounded-card px-5 py-4 text-lg outline-none",
          onNavy ? "bg-linen/10 text-linen" : "bg-stone text-navy",
        )}
      >
        You’re on the list. The first letter is on its way.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit}>
      <label
        htmlFor={inputId}
        className={cn(
          "block text-base font-medium",
          onNavy ? "text-linen" : "text-navy",
        )}
      >
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          ref={input}
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (touched) setError(validate(event.target.value));
          }}
          onBlur={() => {
            if (!email) return;
            setTouched(true);
            setError(validate(email));
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder="name@example.com"
          className={cn(
            "min-h-12 w-full flex-1 rounded-full border bg-white px-5 text-base text-navy placeholder:text-muted",
            error ? "border-alert" : "border-line",
          )}
        />
        <Button type="submit" variant={onNavy ? "brass" : "primary"}>
          Sign up
        </Button>
      </div>
      <p
        id={errorId}
        aria-live="polite"
        className={cn(
          "mt-2 min-h-6 text-base",
          onNavy ? "text-brass" : "text-alert",
        )}
      >
        {error}
      </p>
    </form>
  );
}
