"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/content";

/**
 * Sticky nav. It sits white-on-orange over the hero and flips to
 * dark-on-paper once the hero has scrolled past, matching the reference.
 */
export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid
          ? "bg-paper/90 text-ink border-hair border-b backdrop-blur"
          : "text-white"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-6 lg:px-10">
        <a href="#home" className="text-xl font-bold tracking-tight">
          {profile.first}
          <sup className="ml-0.5 align-super text-[0.45em]">®</sup>
        </a>

        <nav className="hidden items-center gap-12 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-orange text-sm transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 flex-col items-end justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-7 bg-current transition-transform duration-300 ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-7 bg-current transition-transform duration-300 ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>

        <a
          href="#contact"
          className="border-hair/40 hidden border-l pl-8 text-sm md:block lg:pl-10"
        >
          <span className="hover:text-orange transition-colors">Let&rsquo;s Talk</span>
        </a>
      </div>

      {open && (
        <div className="bg-paper text-ink fixed inset-0 top-20 z-40 flex flex-col gap-2 px-6 py-10 md:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="display border-hair border-b py-4 text-3xl"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-orange display border-hair border-b py-4 text-3xl"
          >
            Let&rsquo;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
