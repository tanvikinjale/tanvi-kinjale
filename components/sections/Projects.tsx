import Badge from "../Badge";
import ProjectCard from "../ProjectCard";
import Reveal from "../Reveal";
import SplitButton from "../SplitButton";
import SplitHeading from "../SplitHeading";
import { projects, socials } from "@/lib/content";

export default function Projects() {
  const github = socials.find((s) => s.label === "Github")!.href;

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32"
    >
      <Reveal>
        <Badge>Portfolio</Badge>
      </Reveal>
      <SplitHeading lead="Selected" rest="Projects." className="mt-7" />

      {/* Offset grid — the second card drops, as in the reference. */}
      <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14">
        {projects.map((p, i) => (
          <div key={p.name} className={i % 2 === 1 ? "md:mt-28" : ""}>
            <ProjectCard {...p} delay={i * 0.1} />
          </div>
        ))}
      </div>

      <Reveal className="mt-16 md:mt-24">
        <SplitButton href={github} external>
          All Projects
        </SplitButton>
      </Reveal>
    </section>
  );
}
