"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Avatar from "./Avatar";
import { profile } from "@/lib/content";

/**
 * Full-bleed orange hero: ruled grid, the name in giant type wrapping the
 * portrait, and two floating cards — the layout of the reference's opening
 * screen.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 120, damping: 24 });
  const py = useSpring(my, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mx.set(nx * 26);
      my.set(ny * 18);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduced]);

  const rise = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[linear-gradient(168deg,#F0511F_0%,#E2431B_46%,#B93518_100%)] text-white"
    >
      <div aria-hidden className="hero-grid absolute inset-0" />

      {/* Name, behind the portrait. */}
      <motion.h1
        {...rise}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="display pointer-events-none absolute inset-x-0 top-[16vh] z-0 text-center text-[clamp(5rem,21vw,17rem)] text-white/25 select-none md:top-[13vh]"
      >
        {profile.first}
      </motion.h1>

      {/* Portrait. */}
      <motion.div
        style={reduced ? undefined : { x: px, y: py }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
      >
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 60 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Avatar className="h-[clamp(22rem,58vh,38rem)] w-auto drop-shadow-[0_30px_60px_rgba(90,20,0,0.35)]" />
        </motion.div>
      </motion.div>

      {/* Surname, in front of the portrait. */}
      <motion.div
        {...rise}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="display pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center text-[clamp(3.5rem,19vw,15rem)] text-white select-none md:bottom-6"
      >
        {profile.last}
      </motion.div>

      <div className="relative z-30 mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-6 pt-28 lg:px-10">
        <div className="flex flex-1 items-start justify-between gap-8">
          <motion.p
            {...rise}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="max-w-[30ch] text-[13px] leading-[1.75] tracking-[0.06em] uppercase md:mt-16 md:text-sm"
          >
            {profile.tagline}
          </motion.p>

          {/* Floating role card, top right. */}
          <motion.a
            {...rise}
            transition={{ duration: 0.8, delay: 0.6 }}
            href="#about"
            className="bg-ink hidden items-center gap-3 p-2.5 pr-3 transition-transform duration-300 hover:-translate-y-1 md:flex"
          >
            <span className="bg-orange-deep h-11 w-11 shrink-0 overflow-hidden">
              <Avatar className="h-full w-full scale-[1.9] translate-y-[18%]" />
            </span>
            <span className="pr-6 leading-tight">
              <span className="block text-[13px] font-semibold text-white">
                {profile.first} {profile.last}
              </span>
              <span className="block text-[11px] text-white/60">
                {profile.role}
              </span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center bg-white/10 text-white">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 11L11 3M11 3H4.5M11 3V9.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </motion.a>
        </div>

        <div className="flex items-end justify-between gap-6 pb-[clamp(6rem,20vw,13rem)]">
          <motion.span
            {...rise}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm font-medium tracking-[0.08em]"
          >
            ©{profile.year}
          </motion.span>

          {/* Floating contact chip, bottom right. */}
          <motion.a
            {...rise}
            transition={{ duration: 0.8, delay: 0.7 }}
            href="#contact"
            className="hidden items-center gap-3 bg-white/95 py-2 pr-2 pl-4 text-[13px] font-medium tracking-[0.06em] text-ink uppercase transition-transform duration-300 hover:-translate-y-1 md:flex"
          >
            Let&rsquo;s Talk
            <span className="bg-orange grid h-8 w-8 place-items-center text-white">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 11L11 3M11 3H4.5M11 3V9.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
