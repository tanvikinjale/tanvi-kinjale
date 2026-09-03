"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * The reference's signature heading: giant uppercase type where the leading
 * words sit in full ink and the trailing words fade to grey, with every word
 * darkening in turn as the block scrolls up through the viewport.
 *
 * `lead` renders dark, `rest` renders muted. Both reveal on scroll.
 */
export default function SplitHeading({
  lead,
  rest = "",
  className = "",
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: {
  lead: string;
  rest?: string;
  className?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  // Runs from "block enters the lower third" to "block reaches mid-screen",
  // so the words resolve while the section is settling into view.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });

  const dark = tone === "dark";
  const words = [
    ...lead.split(" ").filter(Boolean).map((w) => ({ w, muted: false })),
    ...rest.split(" ").filter(Boolean).map((w) => ({ w, muted: true })),
  ];

  return (
    <Tag
      ref={ref}
      className={`display text-[clamp(2.25rem,6.4vw,5.25rem)] ${
        align === "center" ? "text-center" : ""
      } ${className}`}
    >
      {words.map((item, i) => (
        <Word
          key={`${item.w}-${i}`}
          index={i}
          total={words.length}
          progress={scrollYProgress}
          reduced={!!reduced}
          className={
            item.muted
              ? dark
                ? "text-white/40"
                : "text-ink-mute"
              : dark
                ? "text-white"
                : "text-ink"
          }
        >
          {item.w}
        </Word>
      ))}
    </Tag>
  );
}

function Word({
  children,
  index,
  total,
  progress,
  reduced,
  className,
}: {
  children: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
  className: string;
}) {
  // Each word gets its own slice of the scroll range, with the slices
  // overlapping so the reveal reads as a sweep rather than a staircase.
  const span = 1 / total;
  const start = index * span * 0.75;
  const end = start + span * 1.6;

  const opacity = useTransform(progress, [start, end], [0.12, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);

  return (
    <motion.span
      style={reduced ? undefined : { opacity, y }}
      className={`mr-[0.22em] inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}
