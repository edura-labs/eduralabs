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

## To do, in order
1. **Shared layout.** Move Nav, Footer, Motion, ScrollLine, Cursor and ScrollTop from `app/page.tsx` into `app/layout.tsx`, wrapping `<main className="relative">{children}</main>`.
   - Change the `#section` hrefs in `content/site.ts` (`nav.links`, the CTAs) to the new routes.
2. **CSS for the new pieces** in `app/globals.css`, following the existing comment style:
   - Roll: `.roll`, `.roll-letter` (height 1.2em, overflow clip) and `.roll-track` (two stacked copies, `translate: 0 -50%` on `a:hover`/`:focus-visible`, 340ms).
   - Nav: `.nav-tab` with `[aria-current=page]` as a filled pill, `.glass` (translucent surface with blur and a pointer highlight using `--lx`/`--ly`/`--lin`), and `.menu-sheet` / `.menu-item` (a staggered roll-in).
   - Grid backdrop: `.grid-bg`, copied from gideonchukwuoma.com:
     - `--grid-line: color-mix(in srgb, var(--line) 60%, transparent)` and `--grid-size: clamp(1.7rem, 4vw, 3.5rem)`.
     - Two 1px linear-gradients, masked to fade in at the top and out at the bottom.
   - Scroll line: `.scroll-line` (absolute, inset 0, z -1, pointer-events none, with a horizontal mask that fades it to about 15% in the middle third), `.sl-dim` / `.sl-lit` (dotted strokes, `stroke-dasharray: 1 9`, round caps), `.sl-node.lit` and `.sl-head`.
   - Frames: `.browser`, `.browser-bar` and `.phone`, for screenshots.
   - Select chevron: `select.field` with `appearance: none`, a chevron background at `right 1rem center`, and `padding-right: 2.75rem`.
   - 3D cards: a soft lift shadow on `.card[data-tilt]:hover`, and `transform-style: preserve-3d`.
3. **Pages.** Each page opens with `PageHead`; nothing else is shared.
   - `/` (home): hero, statement, practices, featured work (`ProjectCard`), process, a Launchpad teaser, an About teaser, WorldCta, and a contact CTA.
   - `/work`: live projects grid, plus an "In progress" section for `status: "in-progress"`.
   - `/work/[slug]`: uses `generateStaticParams` from `projects`.
     - Layout like gideonchukwuoma.com: a back link, headline with emphasis, summary, and a spec list (Role, Client, Platforms, Stack).
     - Then a visit link, a screenshots gallery (`Frame`), the steps, and a next-project card.
   - `/about`: vision and mission first, then values (6 cards), how we work, and **the CEO section last**.
   - `/launchpad`: its own look. Who it's for, **requirements**, what you get, steps, a FAQ (`<details>`), and the application form.
   - `/contact`: the brief form below.
4. **Forms in the style of nexahub-alpha.vercel.app/contact.**
   - Layout: a left column with the email, 3 steps (send brief → we reply → plan together) and links; a right card holding a numbered form.
   - Choices are icon cards (multi-select checkboxes) and pill radios. Then name, email, phone or WhatsApp, an optional "Add a note" that expands, the honeypot, and a send button.
   - Contact: what you need (Web app, Mobile application, Product design, AI, Not sure), stage, timing, and how to reach you. Subject: `"<kind subjectPrefix>: <name>"`.
   - Launchpad: track, Student / Fresh graduate, degree class (if Fresh graduate and below 2:1, show that they are not eligible and block submit), institution, course, graduation year, portfolio link. Subject: `"Launchpad application: <name>"`.
   - Both forms reuse the Web3Forms post in `components/contact-form.tsx`, adapted in that file. Don't add a new form library.
5. **Real snapshots** of altiorcrm.com, elinaacademy.com, westernpacificsolutionslimited.com and staging.altiorlogistics.com.
   - Desktop at 1440×900 and phone at 390×844, saved as webp in `public/work/<slug>/`, then listed in that project's `shots` in `content/work.ts`.
   - If you can browse, capture them with Playwright; otherwise ask Gideon.
   - **Altior Logistics needs Altior's written OK before it goes live.** Check with Gideon.
6. **Page-speed pass.**
   - Every `next/image` has width and height, and only the hero image is `priority`.
   - The 3D hero loads lazily after first paint, with the fallback shown until then.
   - No `opacity: 0` on above-the-fold content before JS runs. Fonts come from `next/font`.
7. **Check everything.**
   - Run lint and build, then check 375 / 820 / 1440 px in light and dark, with reduced motion and with keyboard only.
   - Update README.md (the page list, `content/` files and forms), then commit.

## Open questions for Gideon
- Should commits be authored by "Eduralabs <hello@eduralabs.com>" (used so far) or by his own name?
- Confirm that Elina Academy's role includes "Brand identity", and that Altior Logistics' role is "Product development".
- Get Altior's written OK to show the staging site.
