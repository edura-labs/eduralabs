# AGENTS.md — rules for any coding agent (Codex, Claude, others)

Eduralabs marketing site: a single page at eduralabs.com. Read `docs/brief.md` (positioning, sections) and `docs/brand.md` (tokens, the "dimple" signature) before changing anything.

## Stack
Next.js 16 (App Router, TS) · Tailwind v4 · Lenis + GSAP ScrollTrigger · React Three Fiber/drei · Web3Forms. Deploy: Vercel.
Next 16 has breaking changes — check `node_modules/next/dist/docs/` before using an API you're unsure of.

## Where things live
- `content/site.ts` — ALL copy. Change words here, never hard-code copy in components.
- `docs/tokens.css` — ALL colors, shadows, radii, fonts. No raw hex in components.
- `components/motion.tsx` — all scroll motion, driven by `data-speed`, `data-reveal`, `data-line`. Add motion by adding attributes, not new effects.
- `components/hero-scene.tsx` — the only WebGL. `hero-scene-fallback.tsx` is its static twin; keep both in sync.
- `components/contact-form.tsx` — posts to Web3Forms with `NEXT_PUBLIC_WEB3FORMS_KEY`.

## Rules
- Smallest change that fully solves the task. No new dependencies without a reason in the PR.
- Flat surfaces only: no neumorphic shadows. Cards are `.card`, controls use `.chip`, `.field`, `.icon-btn`, `.btn-primary`, `.btn-secondary`.
- Pointer interactions go through `data-spotlight`, `data-tilt`, `data-magnetic` (handled in `components/motion.tsx`).
- Body text ≥ 4.5:1 contrast. Every motion path must have a `prefers-reduced-motion` answer.
- Don't invent stats, clients, testimonials or years.
- Run `npm run lint && npm run build` before you finish.

## Lanes (so two agents don't collide)
- Codex: tasks listed in `docs/tasks-codex.md`, one branch per task (`codex/<task>`).
- Claude: design system, motion, 3D, and anything not in that file.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
