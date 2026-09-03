import Reveal from "../Reveal";
import SplitButton from "../SplitButton";
import { profile } from "@/lib/content";

/** Replaces the reference's pricing block — Tanvi isn't selling packages. */
export default function CTA() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 pb-24 lg:px-10 lg:pb-32">
      <Reveal>
        <div className="bg-ink flex flex-col gap-8 p-10 text-white md:flex-row md:items-center md:justify-between lg:p-14">
          <div>
            <p className="flex items-center gap-2.5 text-xs tracking-[0.14em] text-white/60 uppercase">
              <span className="bg-orange inline-block h-2 w-2 rounded-full" />
              Available for opportunities
            </p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(1.75rem,4vw,3.25rem)]">
              Open to full stack &amp; AI roles
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitButton href={profile.resume} download>
              Download CV
            </SplitButton>
            <SplitButton href="#contact">Get in touch</SplitButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
