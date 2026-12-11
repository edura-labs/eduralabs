# Handoff: current work

Whoever picks this up (Codex or Claude) starts here. When you finish an item, tick it off, add notes, and commit.

## Where we are
- `main` is the live single-page site.
- Branch **`wip/multipage-site`** turns it into a multi-page site and applies the owner's latest fix list. Work there, and merge to `main` only when every item below is done and `npm run build` passes.

## Done on the branch (in the code, not yet visually tested)
- [x] Hero 3D blocks are bigger, sit further right on desktop and centred on phones (`hero-scene.tsx`, `hero.tsx`).
- [x] Case-study data for 5 projects in `content/work.ts`: AltiorCRM, Elina Academy, Western Pacific, Wisperia, and Altior Logistics (in progress).
- [x] Page copy in `content/pages.ts`: About (vision, mission, values, CEO), Launchpad (requirements, offers, steps, FAQ, form copy), Contact (enquiry kinds with their email subject prefixes), Work.
- [x] Wisperia screenshots in `public/work/wisperia/` (960×2086 webp).
- [x] `components/nav.tsx`: glass pill, letter-roll tabs, pointer light, `aria-current` from the pathname, and a full-screen phone menu.
- [x] `components/footer.tsx` and `components/ui.tsx`, the shared building blocks.
- [x] `components/scroll-line.tsx` rewritten as a weaving SVG path, with one swing per `<section>` of `<main>`.
- [x] `components/motion.tsx` re-attaches on every route change. `data-tilt` cards now lift their `data-depth` children.

## Incident, 11 Dec 2026
PR #1 merged `wip/multipage-site` into `main` while the branch was half-built (54cdb31). Vercel deployed it and the live page went blank. Fix: Instant Rollback in Vercel, then merge the finished branch. Rule added to AGENTS.md: merging into `main` deploys.

## Done (second pass)
- [x] **1. Shared layout.** `app/layout.tsx` now holds the shared chrome; nav and CTA links point to routes.
- [x] **2. CSS** for roll, glass nav, grid backdrop, scroll line, 3D cards, frames, select chevron, Launchpad and the brief form (all in `app/globals.css`).
- [x] **3. Pages.** `/`, `/work`, `/work/[slug]`, `/about`, `/launchpad` and `/contact` are built. `npm run build` prerenders all of them.
- [x] **4. Forms.** The nexahub-style brief lives in `components/contact-form.tsx` (variants `contact` and `launchpad`), with subjects per kind and the 2:1 eligibility block.
- [x] Checked at 1440 and 390 px in light and dark. The scroll line starts below each page header. Lint and types are clean.
- [x] README rewritten for the multi-page structure.

## To do, in order
5. **Real snapshots** of altiorcrm.com, elinaacademy.com and westernpacificsolutionslimited.com. (Altior Logistics done: an 800×500 hero snapshot in `public/work/altior-logistics/`. Per Gideon it is shown in progress, with no link to staging.)
   - Desktop at 1440×900 and phone at 390×844, saved as webp in `public/work/<slug>/`, then added to that project's `shots` in `content/work.ts`. Desktop shots show in a browser frame, phone shots in a phone frame.
   - **Blocked:** Claude's network can't reach these sites. Gideon has been asked to allow the 4 domains in claude.ai Settings → Capabilities. If you can browse, capture them with Playwright.
   - Snapshots can be taken through the built-in browser on Gideon's Mac: its screenshots save as files at 800px wide.
6. **Page-speed pass.**
   - Only the hero is `priority`; check that every other `next/image` lazy-loads.
   - The 3D hero is already lazy (`dynamic`, no SSR) with the fallback shown first. Check that nothing above the fold starts at `opacity: 0` before JS runs; `data-reveal` only applies below the fold.
   - Run Lighthouse on `/` and `/work/wisperia` in mobile mode and fix anything below 90.
7. **Final checks.**
   - Test at 820 px (tablet) and around 280 px (foldable outer screen), then keyboard-only (skip link, menu, form), then reduced motion.
   - Test a real form send once the Web3Forms key is set on Vercel. Check the email subject for each kind and for Launchpad.
   - Then merge `wip/multipage-site` into `main`.

## Known nits (low priority)
- On phones the scroll line's horizontal swings cross text faintly. If it looks busy, swing narrower on screens under 768px.
- The phone menu has no focus trap yet. Tab can leave the sheet.

## Open questions for Gideon
- Should commits be authored by "Eduralabs <hello@eduralabs.com>" (used so far) or by his own name?
- Confirm that Elina Academy's role includes "Brand identity", and that Altior Logistics' role is "Product development".
- Get Altior's written OK to show the staging site.
