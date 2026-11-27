type Tone = "dark" | "light";

/**
 * The House Mattas mark, redrawn as a vector from the client's logo:
 * two house-towers (navy and amber) bridged into an "H", with windows
 * and the builder's helmet. On dark grounds the navy tower turns paper.
 */
export function Mark({
  tone = "dark",
  className = "",
  title,
}: {
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const left = tone === "light" ? "var(--color-paper)" : "var(--color-navy)";
  return (
    <svg
      viewBox="0 0 1030 668"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        fill={left}
        fillRule="evenodd"
        d="M145 8H395V228L260 432H395V660H145V432H10L145 240Z M215 60h45v41h-45z M270 60h45v41h-45z M215 109h45v41h-45z M270 109h45v41h-45z"
      />
      <path fill={left} d="M520 232H638L505 432H388Z" />
      <path
        fill="var(--color-amber)"
        fillRule="evenodd"
        d="M630 8H875V230H1010L875 425V660H630V430L760 232H630Z M705 60h45v41h-45z M760 60h45v41h-45z M705 109h45v41h-45z M760 109h45v41h-45z"
      />
      <path fill="var(--color-amber)" fillRule="evenodd" d="M900 212C900 172 922 148 952 148S1004 172 1004 212Z M946 150h12v44h-12Z M892 212h132v11H892Z" />
    </svg>
  );
}

type Props = {
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** Full lock-up: mark + classic serif wordmark, as on the client's letterhead. */
export default function Logo({ tone = "dark", size = "md", className = "" }: Props) {
  const text = tone === "light" ? "text-paper" : "text-navy";
  const sub = tone === "light" ? "text-paper/70" : "text-navy/70";
  const s = {
    sm: { mark: "h-8 w-auto", word: "text-[1.15rem]", sub: "text-[0.5rem]", gap: "gap-3" },
    md: { mark: "h-10 w-auto", word: "text-[1.4rem]", sub: "text-[0.56rem]", gap: "gap-3.5" },
    lg: { mark: "h-16 w-auto", word: "text-[2.2rem]", sub: "text-[0.7rem]", gap: "gap-5" },
  }[size];

  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`}>
      <Mark tone={tone} className={s.mark} />
      <span className={`flex flex-col leading-none ${text}`}>
        <span className={`font-serif font-semibold tracking-[0.04em] ${s.word}`}>HOUSE MATTAS</span>
        <span className={`mt-1.5 flex items-center gap-2 font-sans font-bold uppercase tracking-[0.34em] ${s.sub} ${sub}`}>
          <span className="h-px w-3 bg-amber" aria-hidden="true" />
          Properties Ltd.
        </span>
      </span>
    </span>
  );
}
