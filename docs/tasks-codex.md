# Handoff: current work

Whoever picks this up (Codex or Claude) starts here. When you finish an item, tick it off, add notes, and commit.

## Where we are

- The multi-page site is **live** on eduralabs.com. `main` has `b3eebf6`, merged through PR #2 on 11 Dec 2026.
- Keep working on the branch **`wip/multipage-site`**. Update it from `main` first: `git pull origin main`.
- When an item below is finished, built and checked, open a pull request into `main`. Merging that PR deploys it.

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

- [x] **5. Real snapshots.** AltiorCRM, Elina Academy and Western Pacific have desktop hero covers and additional desktop and mobile screenshots. Wisperia uses its Google Play listing as the cover and retains its app screens. Altior Logistics retains its hero, adds two marketing-page snapshots, and remains in progress without a staging link.
  - The shared scroll line uses the content height. Case-study links target the destination header, and Lenis cancels active scroll inertia on navigation. The site privacy policy is linked in the footer and both forms.
- [ ] **6. Page-speed pass.**
  - Only the hero is `priority`; check that every other `next/image` lazy-loads.
  - The 3D hero is already lazy (`dynamic`, no SSR) with the fallback shown first. Check that nothing above the fold starts at `opacity: 0` before JS runs; `data-reveal` only applies below the fold.
  - Run Lighthouse on `/` and `/work/wisperia` in mobile mode and fix anything below 90.
- [ ] **7. Final checks.**
  - Test at 820 px (tablet) and around 280 px (foldable outer screen), then keyboard-only (skip link, menu, form), then reduced motion.
  - Test a real form send once the Web3Forms key is set on Vercel. Check the email subject for each kind and for Launchpad.
  - Then merge `wip/multipage-site` into `main`.

## Hero 3D on phones (12 Dec 2026, done by Claude)

- [x] Removed the `hardwareConcurrency <= 2` gate. iOS WebKit reports 2 cores on every iPhone and Brave randomises the value, so most phones got the static picture. `HeroScene` now has a `PerfProbe` that averages 60 frames and calls `onSlow` under about 28 fps; only then does the hero swap to the fallback.
- Don't gate features on `navigator.hardwareConcurrency` or `deviceMemory`: phone browsers clamp or fake both.

## Known nits (low priority)

- On phones the scroll line's horizontal swings cross text faintly. If it looks busy, swing narrower on screens under 768px.
- The phone menu has no focus trap yet. Tab can leave the sheet.

## SEO (11 Dec 2026, done by Claude)

- [x] robots, sitemap, manifest, a 192px icon and an Apple icon. Per-page canonical, titles and share cards through `pageMeta()`. Organization and WebSite JSON-LD.
- [x] Altior Logistics is off the site (entry and screenshots removed) until it launches and Altior agrees in writing.
- [ ] Gideon: verify eduralabs.com in Google Search Console (Domain property, DNS TXT record on Hostinger), then submit the sitemap and request indexing for `/`.
- [x] The LinkedIn company page exists (confirmed by Gideon) and is now in `sameAs` in the layout's JSON-LD.

## Intro animation (11 Dec 2026, done by Claude)

- [x] `components/intro.tsx` and the `.intro` / `.ib` styles in `app/globals.css`: building blocks stack into the mark, once per visit (sessionStorage), with skip and reduced-motion support.
- Fixed 11 Dec 2026: touch scrolling stayed blocked after the intro on phones until a reload. The scroll hold was only removed when the component unmounted, and it never unmounts. Now `release()` runs the moment the intro ends. Anything the intro adds to `window` must be removed in `release()`.
- Note: don't animate `opacity` on `.ib`. Opacity below 1 flattens the cube faces into one plane and the blocks turn grey.
- To make it play once ever instead of once per visit, change `sessionStorage` to `localStorage` in `introScript`.

## Open questions for Gideon

- Should commits be authored by "Eduralabs <hello@eduralabs.com>" (used so far) or by his own name?
- Confirm that Elina Academy's role includes "Brand identity", and that Altior Logistics' role is "Product development".
- Get Altior's written OK to show the staging site.
