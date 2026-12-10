# eduralabs.com

Marketing site for **Eduralabs**, a remote-first software studio that designs and builds web apps, mobile apps and AI features for companies anywhere.

One page, statically rendered. Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Lenis + GSAP for scroll, React Three Fiber for the hero's 3D. Deployed on Vercel.

## Run it

```bash
npm install
cp .env.example .env.local   # add NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Where things live

| What | File |
|---|---|
| All copy: hero typewriter words, sections, case studies, world-band cities, contact options | `content/site.ts` |
| Colours, shadows, radii, fonts (light and dark) | `docs/tokens.css`, explained in `docs/brand.md` |
| Page layout and section order | `app/page.tsx` |
| Global styles and small component classes (`btn-*`, `chip`, `field`, `card`, `icon-btn`, spotlight, cursor, wordmark) | `app/globals.css` |
| Brief, positioning, sitemap | `docs/brief.md` |
| Rules for coding agents | `CLAUDE.md`, `AGENTS.md`; Codex's task list is `docs/tasks-codex.md` |

## Page, top to bottom

1. **Nav**: logo, section links (tablet and up), Light / Dark / System theme switch, "Start a project".
2. **Hero** (`components/hero.tsx`): typewriter headline (`typewriter.tsx`), fixed opening and rotating endings; the 3D clay blocks (`hero-scene.tsx`) assemble as you scroll. Static twin for reduced motion, no WebGL or 2-core devices: `hero-scene-fallback.tsx`.
3. **Statement**: lines brighten as they scroll past.
4. **Practices**: Software Engineering, Product Design, Eduralabs AI, Edura Launchpad.
5. **Selected work**: AltiorCRM, Elina Academy, Western Pacific (tile art stands in for screenshots).
6. **How we work**: four steps.
7. **Launchpad**: training for students and new graduates.
8. **About**: founder photo (`public/team/gideon.webp`).
9. **World band** (`world-cta.tsx`): dotted map (`content/world-dots.ts`, generated from world-atlas) with light hopping city to city (a remote team, so no home base), each city showing its live local time.
10. **Contact form** (`contact-form.tsx`): sends to hello@eduralabs.com through Web3Forms.
11. **Footer** with the pressed-in "eduralabs" wordmark.

Always on screen: the dotted scroll path in the left margin (`scroll-line.tsx`, every screen size; its dots light in the accent as you scroll, and each section's node lights when reached), scroll-to-top button, custom cursor (`cursor.tsx`, mouse and trackpad only).

## Motion rules

- All scroll motion runs from `components/motion.tsx` through data attributes: `data-speed` (parallax), `data-reveal` (fade up once), `data-line` (statement lines).
- Pointer interactions, mouse and trackpad only, use the same file: `data-spotlight` (a soft accent light follows the pointer across a card), `data-tilt` (case-study art leans toward the pointer), `data-magnetic` (main buttons drift toward the pointer).
- Every effect has a reduced-motion answer: no smooth scroll, a static hero, the typewriter's first line, a still map, the system cursor.
- The theme switch (`components/theme.tsx`) uses the View Transitions API: the old page sinks back while the new theme spreads from the switch. Browsers without it switch instantly.

## Responsive

Checked at 390px (phone) and 1440px (desktop). Layouts stack below 768px, the nav collapses to logo, theme button and CTA, the world map widens past the card so cities stay legible, and on phones the scroll path runs in the 8px edge, passing behind full-width cards.

## Contact form setup

1. At web3forms.com, enter **hello@eduralabs.com** and take the access key from that inbox.
2. Add it as `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` and in Vercel → Settings → Environment Variables.

Without a key the form tells visitors to email hello@eduralabs.com directly.

## Deploy (Vercel + Hostinger domain)

1. Vercel → Add New → Project → import `edura-labs/eduralabs` → Deploy.
2. Vercel → Settings → Domains → add `eduralabs.com` and `www.eduralabs.com`.
3. Hostinger → DNS records, using the values Vercel shows (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`). Remove old `A`/`CNAME` records on `@`/`www`; leave MX and TXT records alone, since they carry email.
4. Wait for "Valid configuration" in Vercel. HTTPS is automatic.
