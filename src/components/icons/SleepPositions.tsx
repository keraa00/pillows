import type { ReactNode, SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

// Small side-view line drawings for the concierge's first question.
function Drawing({ children, ...props }: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 40"
      width={64}
      height={40}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

const Bed = () => (
  <>
    <path d="M3 33h58" />
    <rect x="5" y="24" width="17" height="7" rx="3.5" />
  </>
);

export const BackSleeper = (props: Props) => (
  <Drawing {...props}>
    <Bed />
    <circle cx="14" cy="18.5" r="4.5" />
    <path d="M14 14v-1.5" />
    <path d="M18.5 20.5H43l12 2.5" />
    <path d="M55 23v-5.5" />
    <path d="M24 20.5c3 2 7 2.5 10 2" />
  </Drawing>
);

export const SideSleeper = (props: Props) => (
  <Drawing {...props}>
    <Bed />
    <circle cx="14" cy="18.5" r="4.5" />
    <path d="M18.5 20c6-1.2 12-.6 18 2.6l8.5-6.6 7.5 8" />
    <path d="M24 21.5c1.5 3 4.5 4.5 8 4" />
  </Drawing>
);

export const StomachSleeper = (props: Props) => (
  <Drawing {...props}>
    <Bed />
    <circle cx="14" cy="19.5" r="4.5" />
    <path d="M9.5 24.5 6 20" />
    <path d="M18.5 23.5H44l12 3" />
    <path d="M56 26.5l2.5 4" />
  </Drawing>
);

export const ChangingSleeper = (props: Props) => (
  <Drawing {...props}>
    <path d="M3 33h58" />
    <rect x="24" y="16.5" width="16" height="7" rx="3.5" />
    <path d="M21 13.5a13 13 0 0 1 22 0" />
    <path d="m43 13.5-4.2-.4M43 13.5l.9-4.1" />
    <path d="M43 26.5a13 13 0 0 1-22 0" />
    <path d="m21 26.5 4.2.4M21 26.5l-.9 4.1" />
  </Drawing>
);
