"use client";

import { useState } from "react";
import Badge from "../Badge";
import { profile } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Web3Forms-backed contact card.
 *
 * The submission must happen in the browser: Web3Forms rejects server-side
 * posts on the free plan ("Use our API in client side"). That means the key
 * has to be readable by client code, which in Next.js requires the
 * NEXT_PUBLIC_ prefix — a bare WEB3FORMS_KEY compiles to `undefined` here.
 *
 * Exposing it is by design; an access key only authorises posting to the
 * inbox that owns it.
 */
export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!accessKey) {
      setStatus("error");
      setError(
        "The form isn't connected. The environment variable must be named " +
          "NEXT_PUBLIC_WEB3FORMS_KEY — the prefix is required — and Vercel " +
          "needs a redeploy after you add it.",
      );
      return;
    }

    setStatus("sending");
    setError("");
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    data.append("access_key", accessKey);
    data.append("subject", "New message from your portfolio");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message ?? "Failed");
      setStatus("sent");
      formEl.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  }

  const field =
    "w-full border-b border-hair bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-ink-mute focus:border-orange";

  return (
    <section id="contact" className="mx-auto max-w-[1360px] px-6 pb-24 lg:px-10 lg:pb-32">
      <div className="relative overflow-hidden bg-[linear-gradient(150deg,#F0511F_0%,#D53E1A_50%,#8E2A12_100%)] p-6 md:p-12 lg:p-16">
        <div aria-hidden className="hero-grid absolute inset-0" />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center lg:gap-20">
          <div className="bg-card p-7 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">
              Reach Out to Me
            </h3>

            {status === "sent" ? (
              <div className="py-12 text-center">
                <p className="display text-orange text-2xl">Message sent</p>
                <p className="text-ink-mute mt-3 text-sm">
                  Thanks — I&rsquo;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs font-medium tracking-[0.08em] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={field}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-xs font-medium tracking-[0.08em] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={field}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="text-xs font-medium tracking-[0.08em] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={3}
                    placeholder="What would you like to build?"
                    className={`${field} resize-none`}
                  />
                </div>

                {/* Web3Forms honeypot. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  className="hidden"
                  aria-hidden
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-ink w-full py-4 text-[13px] font-medium tracking-[0.1em] text-white uppercase transition-colors hover:bg-black disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Your Message"}
                </button>

                {status === "error" && (
                  <p className="text-sm text-red-700" role="alert">
                    {error}{" "}
                    <a href={`mailto:${profile.email}`} className="underline">
                      Email me instead
                    </a>
                    .
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="text-white">
            <Badge>Get in Touch</Badge>
            <h2 className="display mt-6 text-[clamp(2.25rem,6vw,4.75rem)]">
              Let&rsquo;s build
              <br />
              together
            </h2>
            <p className="mt-6 max-w-[42ch] text-sm leading-relaxed text-white/80">
              Looking for a full stack or AI engineer? I&rsquo;m open to roles and
              collaborations — send a note, or reach me directly.
            </p>
            <div className="mt-8 space-y-1.5">
              <a
                href={`mailto:${profile.email}`}
                className="block text-lg font-semibold tracking-tight hover:underline"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="block text-sm text-white/70 hover:underline"
              >
                {profile.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
