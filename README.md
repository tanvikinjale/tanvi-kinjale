# Tanvi Kinjale — Portfolio

Personal portfolio site. Single page, built with Next.js 16 (App Router), Tailwind v4 and
Motion.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing the content

**All resume-derived copy lives in [`lib/content.ts`](lib/content.ts).** Every section reads
from it, so updating a job, project, skill or stat means editing that one file — no component
holds hardcoded copy.

The downloadable CV is `public/Tanvi_Kinjale_Resume.pdf`. Replace that file to update it.

## Connecting the contact form

The form is wired to [Web3Forms](https://web3forms.com) but has no key yet, so it currently
shows a setup message and falls back to a `mailto:` link.

1. Create a free access key at web3forms.com using `tanvikinjale28@gmail.com`.
2. `cp .env.example .env.local`
3. Paste the key into `NEXT_PUBLIC_WEB3FORMS_KEY` and restart `npm run dev`.

**The `NEXT_PUBLIC_` prefix is required and cannot be shortened.** Web3Forms
rejects server-side posts on the free plan (*"Use our API in client side"*), so
the form submits from the browser — and Next.js only exposes `NEXT_PUBLIC_*`
variables to browser code. Naming it plain `WEB3FORMS_KEY` makes it read as
`undefined`, and the form reports that it isn't connected.

The key is safe to expose publicly — it only authorises posting to your own inbox.

## The avatar

`components/Avatar.tsx` is a hand-authored SVG portrait, not a photo. Its colours are CSS
custom properties, so it can be retuned in one place:

```tsx
<Avatar style={{ "--av-hair": "#3B2417", "--av-skin": "#E8B98F" }} />
<Avatar glasses />
```

To use a real photograph instead, swap the `<Avatar />` call in `components/Hero.tsx` for a
Next.js `<Image />`. Nothing else in the site references the component.

## Design system

Adapted from a Framer portfolio reference (`reference.mp4`, untracked). Tokens are defined
once in `app/globals.css`:

| Token | Value | Used for |
| --- | --- | --- |
| `--color-orange` | `#EE441A` | hero, section titles, CTAs, ✳ marks |
| `--color-paper` | `#F4F4F4` | page canvas |
| `--color-ink` | `#0A0A0A` | black cards, footer bar, primary text |
| `--color-ink-mute` | `#8A8A8A` | the faded half of split headings |
| `--color-chip` | `#E9E7E8` | tag pills, secondary buttons |

Type is Archivo (display) + DM Sans (body), both via `next/font/google`.

The recurring pieces are `SplitHeading` (the scroll-driven word reveal), `Badge`,
`SplitButton`, `NumberedRow`, `StatOutline` and `Marquee`. Every animation is wrapped in a
`prefers-reduced-motion` guard.

## Deploying

Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new), and add
`NEXT_PUBLIC_WEB3FORMS_KEY` as an environment variable.

Then **redeploy**. `NEXT_PUBLIC_*` values are inlined at build time, so an
already-built deployment will not pick up a new or renamed variable on its own.
