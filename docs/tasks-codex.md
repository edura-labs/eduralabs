# Tasks for Codex

Self-contained jobs that don't touch motion, 3D or the design system. One branch per task.

1. **Real project screenshots** — add `public/work/<id>.webp` (1600×1200) for altiorcrm, elina-academy, western-pacific, and render them inside the `Tiles` frame in `app/page.tsx` via `next/image` when present. Keep the tile composition as the fallback.
2. **AltiorCRM quote** — when Gideon supplies it, set `work.items[0].quote` in `content/site.ts` and render it under the summary (blockquote + name/role).
3. **Open Graph image** — `app/opengraph-image.tsx` (1200×630) using brand tokens and the mark from `public/brand/mark.svg`.
4. **Privacy note** — a short `/privacy` page explaining the contact form data goes to hello@eduralabs.com via Web3Forms and nothing else is collected.
