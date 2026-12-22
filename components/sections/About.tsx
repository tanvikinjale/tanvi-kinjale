import Avatar from "../Avatar";
import Badge from "../Badge";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import StatOutline from "../StatOutline";
import { profile, stats } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32">
      <Reveal>
        <Badge>Better Digital Systems</Badge>
      </Reveal>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-16">
        <SplitHeading lead="My Impact" rest="Across Full Stack And AI" />

        <Reveal delay={0.1} className="order-first lg:order-none">
          <div className="bg-orange ml-auto h-56 w-44 overflow-hidden md:h-64 md:w-52">
            <Avatar className="h-full w-full scale-[1.35] translate-y-[10%]" />
          </div>
          <p className="text-ink-soft mt-6 max-w-[34ch] text-sm leading-relaxed">
            Hi, I&rsquo;m {profile.first} — a {profile.role} based in{" "}
            {profile.location}. Most recently I built AI-powered backend
            systems at Deloitte.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <p className="text-ink-mute mt-10 max-w-[70ch] text-base leading-[1.85]">
          I work across the whole stack — React and Next.js interfaces, the
          FastAPI and .NET services behind them, and the databases underneath.
          Lately that has meant AI work: LangGraph agents that pause for human
          approval, evaluations that test whether their output can be trusted,
          and OCR pipelines for messy enterprise documents. I&rsquo;ve shipped in C# on IIS, in Python with FastAPI and
          Flask, and in JavaScript end to end.
        </p>
      </Reveal>

      <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <StatOutline value={s.value} label={s.label} note={s.note} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
