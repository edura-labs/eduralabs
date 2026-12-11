# AGENTS.md: rules for any coding agent (Codex, Claude, others)

Eduralabs (eduralabs.com) is a **remote-first software studio** that designs and builds web, mobile and AI products for companies. The team works from anywhere. Never name a city as the company's base.

Before you change anything, read the following:
- `docs/tasks-codex.md`: **the handoff**, covering what is in progress, what is done and what to do next. Start here.
- `docs/brief.md` for positioning, and `docs/brand.md` for tokens and the signature.
- `CLAUDE.md`: the owner's rules. They apply to you too and are repeated below.

## Owner's rules (from CLAUDE.md, binding)
- Follow the existing patterns for UI, code, comments, logic, and colour and theme. If a file already exists for a similar feature, use its pattern and structure.
- Do not create new files unless necessary.
- After every task, commit all changes (the owner's and yours) with a clear, suitable message. **Do not add a co-author line**, and do not credit an AI in the commit.
- If something is unclear or needs the owner's decision, ask Gideon. Don't guess.
- Every UI change must work on phones, tablets, foldables and very small or very large screens.
- Keep `README.md` up to date with how the app and project work.

## Stack
- Next.js 16 (App Router, TypeScript), Tailwind v4, Lenis with GSAP ScrollTrigger, React Three Fiber/drei, and Web3Forms. Deployed on Vercel from `main` (framework preset: Next.js).
- Next 16 has breaking changes. Check `node_modules/next/dist/docs/` before using an API you are unsure of. `next.config.ts` has `cacheComponents` and `partialPrefetching` turned on.

## Where things live
- `content/site.ts` holds home page copy, nav and footer. `content/pages.ts` holds the About, Launchpad, Contact and Work page copy. `content/work.ts` holds the case studies (one entry per project; screenshots in `public/work/<slug>/`). Never hard-code copy in components.
- `docs/tokens.css` holds all colours, shadows, radii and fonts, with light values plus `:root[data-theme="dark"]`. No raw hex values in components.
- `components/motion.tsx` holds all motion. Add motion by adding attributes, not new effects:
  - Scroll: `data-speed` (parallax), `data-reveal` and `data-line`.
  - Pointer: `data-spotlight`, `data-tilt` (with `data-depth` children that rise) and `data-magnetic`.
- `components/hero-scene.tsx` is the only WebGL. `hero-scene-fallback.tsx` is its static twin, so keep the two in sync.
- `components/nav.tsx` is the glass pill nav with the letter-roll tabs. `components/footer.tsx` is the footer. `components/ui.tsx` holds the shared pieces: Logo, PageHead, SectionHead, List, Tiles, Frame, Cover and ProjectCard.
- `components/scroll-line.tsx` is the dotted path that weaves left to right behind the page.
- `components/theme.tsx` is the light/dark/system switch with its 3D view transition. **Leave this effect as it is.**

## Design rules
- Apple-style, flat and premium. No neumorphic shadows. Reuse `.card`, `.chip`, `.field`, `.icon-btn`, `.btn-primary`, `.btn-secondary` and `.glass`.
- Body text must have at least 4.5:1 contrast in both themes. Touch targets must be at least 44px.
- Every motion path needs an answer for `prefers-reduced-motion`.

## Content and confidentiality (strict)
- Don't invent stats, clients, testimonials, years or results.
- **Altior** (altiorcrm.com and staging.altiorlogistics.com): describe only what is visible on the public sites.
  - Never use Altior's contract, build spec, PDFs or internal documents. Never paste them into any tool.
  - Eduralabs' role on AltiorCRM is "Feature development" and "Maintenance and support" only. Altior owns the system.
- **In-progress projects** (`status: "in-progress"`) are shown with a snapshot but get **no `url`**: never link to a staging site from the website.
- **Wisperia** is Eduralabs' own product, built by the founder. It is not client work.
- Never commit secrets. The Web3Forms key lives in `.env.local` and in Vercel as `NEXT_PUBLIC_WEB3FORMS_KEY`.

## Deploying
- **Merging into `main` deploys to production.** Vercel publishes every push to `main` to eduralabs.com. Merge only when the work is finished, built and checked. A half-built merge took the site down once (11 Dec 2026).
- Never run `vercel --prod` yourself. Work on a branch; Vercel gives each branch a preview URL.

## Before you finish
`npm run lint && npm run build`, then check the page at phone (375px), tablet (820px) and desktop (1440px) widths, in light and dark. Then commit, and update README.md if the structure changed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
