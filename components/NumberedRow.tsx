import Reveal from "./Reveal";

/**
 * The reference's 001/002/003 row: index, orange title, muted description,
 * tag chips, and an abstract panel on the right — all above a hairline.
 */
export default function NumberedRow({
  no,
  title,
  body,
  tags,
  hue,
}: {
  no: string;
  title: string;
  body: string;
  tags: readonly string[];
  hue: number;
}) {
  return (
    <Reveal className="hairline grid gap-8 py-12 md:grid-cols-[110px_1fr_minmax(0,340px)] md:gap-10 lg:py-16">
      <div className="flex items-start gap-2 text-sm font-medium">
        <span aria-hidden className="text-orange">
          ✳
        </span>
        {no}
      </div>

      <div>
        <h3 className="display text-orange text-[clamp(1.75rem,3.6vw,3rem)] whitespace-pre-line">
          {title}
        </h3>
        <p className="text-ink-soft mt-5 max-w-[46ch] text-sm leading-relaxed font-medium tracking-[0.04em] uppercase md:text-[15px]">
          {body}
        </p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="bg-chip text-ink-soft px-3 py-2 text-xs font-medium"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden
        className="h-44 w-full overflow-hidden md:h-52"
        style={{
          background: `linear-gradient(135deg, hsl(${hue + 6} 88% 58%), hsl(${
            hue - 6
          } 84% 42%))`,
        }}
      >
        <div className="hero-grid h-full w-full" />
      </div>
    </Reveal>
  );
}
