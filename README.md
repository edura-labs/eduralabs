# eduralabs.com

Marketing site for **Eduralabs**, a small, remote-first software studio that designs, builds and maintains websites, web apps and mobile apps for companies.

All public routes are statically prerendered. Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Lenis + GSAP for scroll, React Three Fiber for the hero's 3D. Deployed on Vercel.

## Run it

```bash
npm install
cp .env.example .env.local   # add NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Where things live

| What | File |
| --- | --- |
| Home copy, nav links, footer, world-band cities | `content/site.ts` |
| About, Launchpad, Contact, Work and Privacy page copy, form options | `content/pages.ts` |
| Case studies (one entry per project) and their screenshots | `content/work.ts`, `public/work/<slug>/` |
| Colours, shadows, radii, fonts (light and dark) | `docs/tokens.css`, explained in `docs/brand.md` |
| Shared chrome on every page: nav, footer, motion, scroll line, cursor, back to top | `app/layout.tsx` |
| Shared building blocks: Logo, PageHead, SectionHead, List, Frame, Cover, ProjectCard | `components/ui.tsx` |
| Global styles and component classes | `app/globals.css` |
| Rules for coding agents | `CLAUDE.md`, `AGENTS.md`; the live handoff is `docs/tasks-codex.md` |

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero (typewriter, 3D blocks), statement, practices, featured work, process, Launchpad teaser, studio overview linking to About, world band |
| `/work` | Live projects, then an "In progress" section |
| `/work/[slug]` | Case study: headline, spec, visit link, screenshots, story, next project. One page per entry in `content/work.ts` |
| `/about` | Vision and mission, core values, how we work, the CEO last |
| `/launchpad` | Programme page with its own deep band: requirements, who it's for, what you get, steps, FAQ, application form |
| `/contact` | Brief form with what happens next beside it (below it on phones and tablets) |
| `/privacy` | Website privacy policy, linked from the footer and both forms |
| Not found | `app/not-found.tsx`, for any unknown address, with links to Work and Contact |

Work cards use the lead screenshot in each project's `shots` array. Case studies show the cover and additional captures in browser and phone frames. In-progress projects can show snapshots, with the staging address omitted from the project data.

Shared on every page:

- **Intro** (`components/intro.tsx`): three clay blocks drop in and stack into the Eduralabs mark, the wordmark rises, and the screen wipes up (about 2.8s). It uses CSS 3D, not WebGL, so it shows on the first paint.
  - It plays once per visit, on whichever page the visitor lands on. A script in `<head>` sets `html[data-intro]` from `sessionStorage` before paint, so it doesn't replay on page changes or reloads.
  - It's skipped under reduced motion. A click, tap or Escape skips it, and a 6s safety timer hands the page back if anything goes wrong.
- **Nav** (`components/nav.tsx`): a glass pill whose links roll letter by letter on hover, as on gideonchukwuoma.com. The current page is marked, and phones get a full-screen menu.
- **Scroll path** (`scroll-line.tsx`): a dotted line that swings from one side to the other, once per section. It sits behind the content and fades in the middle, so it reads as passing behind. It lights up as you scroll.
- **Footer** with the "eduralabs" wordmark, a back-to-top button and the custom cursor with a softly pulsing glow (mouse and trackpad only, disabled with reduced motion).

## Forms

There is one form component (`components/contact-form.tsx`), laid out like nexahub's brief: numbered steps of choice cards and pills, then contact details. Both variants post to Web3Forms with different email subjects:

- **Contact:** "Project enquiry: Name", "Partnership: Name" or "Enquiry: Name", depending on the reason picked.
- **Launchpad:** "Launchpad application: Name". Fresh graduates below a 2:1 are told they aren't eligible, and the form won't send.

## Search (SEO)

- `app/robots.ts` and `app/sitemap.ts` produce `/robots.txt` and `/sitemap.xml`. Bump `lastModified` in the sitemap when content changes.
- Every page sets its metadata with `pageMeta()` in `content/site.ts`: title, description, canonical URL, and share cards for Open Graph and X that use `app/opengraph-image.tsx`.
- In-progress projects get `noindex` and stay out of the sitemap until they launch.
- `app/layout.tsx` carries the Organization and WebSite structured data (JSON-LD): name, logo, email and founder.
- Icons: `app/icon.svg`, `app/icon.png` (192px, the size Google wants for results), `app/apple-icon.png`, and `public/brand/icon-192.png` / `icon-512.png` for `app/manifest.ts`.
- Google Search Console: verify with a **Domain property** using a DNS TXT record on Hostinger. No file is needed in the repo. Then submit `https://eduralabs.com/sitemap.xml`.

## Security headers

`next.config.ts` sends `nosniff`, a referrer policy, a permissions policy and a ban on framing the site with every response. There is no `script-src` policy, because the theme and intro scripts are inline.

## Motion rules

- All scroll motion runs from `components/motion.tsx` through data attributes: `data-speed` (parallax), `data-reveal` (fade up once), `data-line` (statement lines).
- Parallax follows scroll position on the home statement, project covers, About portrait, Launchpad artwork and world map. Travel scales down on narrow screens.
- Pointer interactions, mouse and trackpad only, use the same file: `data-spotlight` (a soft accent light follows the pointer across a card), `data-tilt` (cards lean toward the pointer, and their `data-depth` layers rise), `data-magnetic` (main buttons drift toward the pointer).
- Every effect has a reduced-motion answer: no smooth scroll, a static hero, the typewriter's first line, a still map, the system cursor.
- The theme switch (`components/theme.tsx`) uses the View Transitions API: the old page sinks back while the new theme spreads from the switch. Browsers without it switch instantly.

## Responsive

Checked at 390px (phone) and 1440px (desktop), light and dark. Layouts stack below 768px, the nav collapses to logo, theme button and Menu, grids drop to two or one column, and the world map widens past the card.

## Contact form setup

1. At web3forms.com, enter **<hello@eduralabs.com>** and take the access key from that inbox.
2. Add it as `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` and in Vercel → Settings → Environment Variables.

Without a key the form tells visitors to email <hello@eduralabs.com> directly.

## Deploy (Vercel + Hostinger domain)

1. Vercel → Add New → Project → import `edura-labs/eduralabs` → Deploy.
2. Vercel → Settings → Domains → add `eduralabs.com` and `www.eduralabs.com`.
3. Hostinger → DNS records, using the values Vercel shows (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`). Remove old `A`/`CNAME` records on `@`/`www`; leave MX and TXT records alone, since they carry email.
4. Wait for "Valid configuration" in Vercel. HTTPS is automatic.

## Eduralabs Studio

Run `npm run build` then `node studio/build.mjs`. Open `studio/dist/Eduralabs Studio.html` locally in Chrome. The build embeds the studio logo and fonts from the website build. The editor runs offline and sits outside the public site.

Choose a template or blank canvas. Select a layer to edit its properties, drag to move, or use the upper and lower handles to rotate and resize. Save project downloads editable JSON, including imported images. Open restores that file. Save before closing the tab. Export supports PNG, SVG and the browser’s Save as PDF print option.
