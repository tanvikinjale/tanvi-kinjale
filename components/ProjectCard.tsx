import Image from "next/image";
import Reveal from "./Reveal";

const Arrow = () => (
  <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
    <path
      d="M3 11L11 3M11 3H4.5M11 3V9.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
    />
  </svg>
);

/**
 * Project card with the reference's white label bar underneath.
 *
 * Projects with an image show a real screenshot in a browser frame; the rest
 * fall back to a generated composition in the site palette, so both read as a
 * set. The key points and stack stay visible, since touch screens have no hover.
 */
export default function ProjectCard({
  name,
  kind,
  title,
  body,
  points,
  stack,
  href,
  live,
  image,
  hue,
  delay = 0,
}: {
  name: string;
  kind: string;
  title: string;
  body: string;
  points: readonly string[];
  stack: readonly string[];
  href: string;
  live?: string | null;
  image?: string | null;
  hue: number;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <article className="group bg-white p-2 transition-transform duration-500 hover:-translate-y-2">
        <a
          href={live ?? href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${name}`}
          className="relative block aspect-[4/3] overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(150deg, hsl(${hue + 6} 90% 62%), hsl(${
                hue
              } 86% 50%) 55%, hsl(${hue - 10} 80% 36%))`,
            }}
          >
            <div className="hero-grid absolute inset-0" />
          </div>

          {image ? (
            /*
             * The screenshot floats in a browser frame sized to its own aspect
             * ratio, so nothing is cropped and the gradient still frames it.
             */
            <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 overflow-hidden rounded-lg bg-white shadow-[0_20px_45px_rgba(80,20,0,0.32)] transition-transform duration-700 group-hover:scale-[1.03]">
              <div className="border-hair flex h-7 items-center gap-1.5 border-b bg-[#F6F6F6] px-3">
                <span className="bg-hair h-2 w-2 rounded-full" />
                <span className="bg-hair h-2 w-2 rounded-full" />
                <span className="bg-hair h-2 w-2 rounded-full" />
              </div>
              <div className="relative aspect-[1548/648]">
                <Image
                  src={image}
                  alt={`Screenshot of the ${name} interface`}
                  fill
                  sizes="(max-width: 768px) 90vw, 580px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            /* No screenshot — a loose orbit motif instead. */
            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
              aria-hidden
            >
              <circle
                cx="200"
                cy="140"
                r="96"
                fill="none"
                stroke="#fff"
                strokeOpacity="0.35"
              />
              <circle cx="200" cy="140" r="58" fill="#fff" fillOpacity="0.16" />
              <circle cx="200" cy="140" r="27" fill="#fff" fillOpacity="0.5" />
              <path
                d="M40 240h320"
                stroke="#fff"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
            </svg>
          )}

          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/95 p-5 transition-transform duration-500 group-hover:translate-y-0">
            <p className="text-ink-soft text-sm leading-relaxed">{body}</p>
          </div>
        </a>

        <div className="flex items-center justify-between px-3 py-3.5">
          <span className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] uppercase">
            <span aria-hidden className="text-orange">
              ✳
            </span>
            {name}
          </span>
          <span className="text-ink-mute text-[13px]">/{kind}</span>
        </div>

        <h3 className="px-3 text-base font-semibold tracking-tight">{title}</h3>

        <ul className="mt-3 space-y-2 px-3">
          {points.map((pt) => (
            <li
              key={pt}
              className="text-ink-soft flex gap-2.5 text-sm leading-relaxed"
            >
              <span aria-hidden className="text-orange shrink-0">
                ↗
              </span>
              {pt}
            </li>
          ))}
        </ul>

        <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5 px-3">
          {stack.map((s) => (
            <li key={s} className="bg-chip px-2 py-1 text-[11px]">
              {s}
            </li>
          ))}
        </ul>

        <div className="flex gap-5 px-3 pt-4 pb-3">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors"
            >
              Live site
              <Arrow />
            </a>
          )}
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-ink-mute hover:text-orange inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors"
          >
            Source
            <Arrow />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
