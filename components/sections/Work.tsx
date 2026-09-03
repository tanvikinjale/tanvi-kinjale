import Badge from "../Badge";
import NumberedRow from "../NumberedRow";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import { services } from "@/lib/content";

/** The reference's Services block, remapped to what Tanvi actually builds. */
export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
        <Reveal className="shrink-0 lg:pt-4">
          <Badge>What I Do</Badge>
        </Reveal>
        <SplitHeading lead="Engineering That" rest="Ships To Production" />
      </div>

      <div className="mt-16">
        {services.map((s, i) => (
          <NumberedRow
            key={s.no}
            no={s.no}
            title={s.title}
            body={s.body}
            tags={s.tags}
            hue={16 - i * 4}
          />
        ))}
      </div>
    </section>
  );
}
