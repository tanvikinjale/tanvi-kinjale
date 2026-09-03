import Badge from "../Badge";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <Badge>Career</Badge>
        </Reveal>
        <SplitHeading
          lead="Experience For"
          rest="Modern Companies"
          tone="dark"
          className="mt-7"
        />

        <div className="mt-16 space-y-px">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
              <article className="grid gap-6 border-t border-white/15 py-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12">
                <div>
                  <h3 className="display text-[clamp(1.5rem,2.8vw,2.25rem)]">
                    {job.company}
                  </h3>
                  <p className="mt-3 text-xs tracking-[0.14em] text-white/50 uppercase">
                    _[ {job.period} ]
                  </p>
                  <p className="text-orange mt-4 text-sm font-medium">
                    {job.role}
                  </p>
                </div>
                <ul className="space-y-3">
                  {job.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-3 text-sm leading-relaxed text-white/70"
                    >
                      <span aria-hidden className="text-orange shrink-0">
                        ↗
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
