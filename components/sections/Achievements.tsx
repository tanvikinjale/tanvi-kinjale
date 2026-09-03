import Badge from "../Badge";
import Marquee from "../Marquee";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import { achievements } from "@/lib/content";

/** Reuses the reference's testimonial marquee for wins and certifications. */
export default function Achievements() {
  return (
    <section className="overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <Reveal>
          <Badge>Recognition</Badge>
        </Reveal>
        <SplitHeading
          lead="Wins And"
          rest="Certifications"
          className="mt-7"
        />
      </div>

      <Marquee duration={46} className="mt-16">
        {achievements.map((a) => {
          const body = (
            <>
              <span className="text-orange text-xs tracking-[0.14em] uppercase">
                {a.kind}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {a.title}
              </h3>
              <p className="text-ink-mute mt-2 text-sm leading-relaxed">
                {a.detail}
              </p>
              {a.href && (
                <span className="text-ink mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase">
                  View credential
                  <span aria-hidden>↗</span>
                </span>
              )}
            </>
          );

          const cls =
            "mx-3 flex h-52 w-[19rem] shrink-0 flex-col justify-between bg-white p-6 transition-transform duration-300 hover:-translate-y-1.5";

          return a.href ? (
            <a
              key={a.title}
              href={a.href}
              target="_blank"
              rel="noreferrer"
              className={cls}
            >
              <div>{body}</div>
            </a>
          ) : (
            <div key={a.title} className={cls}>
              <div>{body}</div>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
