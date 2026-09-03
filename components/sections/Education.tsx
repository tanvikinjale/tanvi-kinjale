import Badge from "../Badge";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import { education, skills } from "@/lib/content";

export default function Education() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
        <Reveal className="shrink-0 lg:pt-4">
          <Badge>Foundations</Badge>
        </Reveal>
        <SplitHeading lead="Education And" rest="The Toolkit" />
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08}>
            <article className="bg-ink flex h-full flex-col justify-between p-8 text-white">
              <div>
                <p className="text-orange text-xs tracking-[0.14em] uppercase">
                  {e.period}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {e.school}
                </h3>
                <p className="mt-1 text-sm text-white/50">{e.place}</p>
              </div>
              <div className="mt-10 flex items-end justify-between border-t border-white/15 pt-5">
                <p className="max-w-[22ch] text-sm text-white/70">{e.award}</p>
                <p className="display shrink-0 text-2xl">{e.score}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.06}>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase">
              {group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="bg-chip text-ink-soft px-3 py-2 text-xs font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
