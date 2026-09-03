"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const QUERIES = ["(pointer: fine)", "(prefers-reduced-motion: reduce)"];

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((mq) => mq.addEventListener("change", onChange));
  return () =>
    lists.forEach((mq) => mq.removeEventListener("change", onChange));
}

/** True only where a real pointer exists and motion isn't being reduced. */
function useWantsCustomCursor() {
  return useSyncExternalStore(
    subscribe,
    () =>
      window.matchMedia(QUERIES[0]).matches &&
      !window.matchMedia(QUERIES[1]).matches,
    () => false, // never render it during SSR
  );
}

/** The reference's orange square cursor, with a ring that trails behind it. */
export default function Cursor() {
  const enabled = useWantsCustomCursor();
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      setActive(!!el?.closest("a, button, input, textarea, [data-hover]"));
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="bg-orange pointer-events-none fixed top-0 left-0 z-[100] h-2.5 w-2.5"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        aria-hidden
        className="border-orange pointer-events-none fixed top-0 left-0 z-[100] border"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: active ? 44 : 26,
          height: active ? 44 : 26,
        }}
      />
    </>
  );
}
