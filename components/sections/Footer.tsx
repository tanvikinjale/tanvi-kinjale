import { nav, profile, socials } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-[1360px] px-6 pb-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="max-w-[38ch] text-lg leading-[1.6] tracking-tight">
              <span className="text-ink font-semibold">{profile.bioLead}</span>
              <span className="text-ink-mute">{profile.bioRest}</span>
            </p>
            <div className="mt-10">
              <p className="text-ink-mute text-sm">{profile.phone}</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block text-lg font-semibold tracking-tight hover:underline"
              >
                {profile.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:max-w-md">
            <div>
              <p className="text-ink-mute text-sm">Navigation</p>
              <ul className="mt-4 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="hover:text-orange text-[15px] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-ink-mute text-sm">Elsewhere</p>
              <ul className="mt-4 space-y-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="hover:text-orange inline-flex items-center gap-2 text-[15px] transition-colors"
                    >
                      {s.label}
                      <span aria-hidden className="text-xs">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* The oversized wordmark that closes the reference page. */}
        <p className="display mt-20 text-center text-[clamp(4rem,19vw,15rem)] leading-none lg:mt-24 lg:text-right">
          {profile.first}
          <sup className="align-super text-[0.3em]">®</sup>
        </p>
      </div>

      <div className="bg-ink py-5 text-center text-sm text-white/80">
        © {profile.year} {profile.first} {profile.last} — Built with Next.js
      </div>
    </footer>
  );
}
