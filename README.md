# Petros Filippou — portfolio

One-page portfolio and CV site. Next.js (App Router) + React + TypeScript + Tailwind CSS 4, animated with
[Motion](https://motion.dev) (`motion/react`) and a few [React Bits](https://reactbits.dev) components.
It is a static export, hosted on Cloudflare Pages.

## Commands (bun only)

```bash
bun install          # dependencies
bun run dev          # dev server on http://localhost:3000
bun run build        # static export into dist/
bun run start        # serve dist/ locally (bunx serve)
bun run lint         # ESLint (next/core-web-vitals + typescript)
bun run typecheck    # tsc --noEmit
```

## Where things are

| Path | What |
| --- | --- |
| `data/cv.ts` | All content: profile, stats, current role, experience, projects, skills, education. Edit text here. |
| `app/page.tsx` | The page: nav, side panel, hero, now, skills marquee, work, experience, skills, contact, footer. |
| `app/layout.tsx` | Metadata, Open Graph, icons, JSON-LD Person schema. |
| `app/robots.ts`, `app/sitemap.ts` | `robots.txt` and `sitemap.xml` (static). |
| `app/globals.css` | Tailwind theme (colours, Safiro font) and the motion tokens `--ease-out` / `--ease-in-out`. |
| `lib/motion.ts` | The same easing tokens for Motion, reveal duration and stagger. |
| `components/Reveal.tsx`, `ScrollProgress.tsx`, `SkillsMarquee.tsx` | Scroll reveal (hides content only under `html.js`, so the page reads fine without JS), the reading-progress bar, and the skills ticker with its Pause button. |
| `components/BlurText.tsx`, `CountUp.tsx`, `ScrollVelocity.tsx`, `SpotlightCard.tsx` | React Bits components (added with `bunx --bun shadcn@latest add https://reactbits.dev/r/<Name>-TS-TW`), patched for this site: see the `Site change` comments. |
| `public/` | CV PDF, OG image, favicon, icon, fonts, images. |

The site URL used in metadata comes from `NEXT_PUBLIC_SITE_URL` (default `https://filippou-portfolio.pages.dev`).

## Motion rules

Only `transform` and `opacity` animate; easing comes from the tokens above; hover motion is gated by
`@media (hover: hover) and (pointer: fine)`; `prefers-reduced-motion` turns movement off and keeps fades.

## Analytics

None. Google Analytics was removed in the rebuild because it ran without consent. Add it back only behind an
explicit consent click.

## Cloudflare Pages

Build command `bun run build`, output directory `dist`, framework preset "None" (or "Next.js (Static HTML Export)").
