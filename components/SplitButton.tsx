import Link from "next/link";

/**
 * The reference's button: a flat chip-grey body with a 3px orange bar down the
 * left edge and a solid orange square holding an arrow on the right.
 */
export default function SplitButton({
  href,
  children,
  external = false,
  download = false,
  tone = "light",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  const inner = (
    <>
      <span
        aria-hidden
        className="bg-orange absolute inset-y-0 left-0 w-[3px]"
      />
      <span className="px-6 text-[13px] font-medium tracking-[0.08em] uppercase">
        {children}
      </span>
      <span className="bg-orange grid h-9 w-9 shrink-0 place-items-center text-white transition-transform duration-300 group-hover:rotate-45">
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 11L11 3M11 3H4.5M11 3V9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </>
  );

  const cls = `group relative inline-flex h-12 items-center justify-between gap-4 pl-[3px] transition-colors duration-300 ${
    dark ? "bg-ink text-white hover:bg-black" : "bg-chip text-ink hover:bg-hair"
  } ${className}`;

  if (external || download) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
