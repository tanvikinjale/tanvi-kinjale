import Marquee from "../Marquee";
import { techStrip } from "@/lib/content";

/** The "trusted by" logo row, remapped to the stack Tanvi actually works in. */
export default function TechStrip() {
  return (
    <section className="border-hair border-b py-10">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-6 md:flex-row md:items-center md:gap-14 lg:px-10">
        <p className="text-ink shrink-0 text-[13px] leading-snug font-semibold tracking-[0.08em] uppercase">
          Built
          <br className="hidden md:block" /> with
        </p>
        <Marquee duration={38} className="marquee-fade min-w-0 flex-1">
          {techStrip.map((t) => (
            <span
              key={t}
              className="text-ink-mute px-8 text-lg font-semibold tracking-tight whitespace-nowrap md:text-xl"
            >
              {t}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
