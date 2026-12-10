# Eduralabs — brand identity (v1)

## Concept — "the pressed tile"
Eduralabs is a studio where products are shaped by hand before they are shipped. The identity borrows from a maker's bench: soft putty-grey surfaces you could press a thumb into, tiles of clay that become blocks, blocks that become products. Everything is matte, cool and quiet; the only "glaze" is a single ultramarine used for action. The mark is one clay tile with one sharp corner (the edge where it was cut from the slab) and one round dimple (where it was pressed). That dimple is the bridge to the UI: neumorphic controls are literally dimples and bumps in the same surface, and the soft-clay 3D hero shows tiles being pressed and stacked into a product.

## Color tokens
| Token | Light | Dark | Role |
|---|---|---|---|
| `--surface` "Putty" | `#E8EBF1` | `#1A1D28` | page + neumorphic control base |
| `--surface-2` "Slip" | `#F5F6FA` | `#232735` | raised panels, cards, inputs |
| `--ink` "Graphite" | `#161A2E` | `#ECEEF5` | text, logo |
| `--ink-muted` | `#4A5170` | `#A4AAC0` | secondary text |
| `--accent` "Glaze" | `#3B36D9` | `#8F8CFF` | primary CTA fill, links, focus ring, 3D highlight |
| `--accent-ink` | `#FFFFFF` | `#11122A` | text on accent |
| `--line` | `#C9CEDB` | `#343A4D` | hairlines (decorative only) |
| `--spark` "Kiln" | `#FF5A36` | `#FF7A5C` | **fills only** (status dot, one 3D tile). Never text in light mode |

### WCAG contrast (computed, WCAG 2.x relative luminance)
| Pair | Light | Dark |
|---|---|---|
| ink / surface | 14.40 | 14.49 |
| ink / surface-2 | 15.92 | 12.82 |
| ink-muted / surface | 6.51 | 7.27 |
| ink-muted / surface-2 | 7.20 | 6.43 |
| accent / surface (as text) | 6.48 | 5.89 |
| accent / surface-2 (as text) | 7.16 | 5.21 |
| accent-ink / accent (button label) | 7.73 | 6.44 |
| spark / surface | 2.60 ✗ fills only | 6.55 |
| line / surface | 1.32 (decorative) | 1.49 (decorative) |

Accent passes 4.5:1 as text in both themes. Neumorphic controls must carry a visible label/icon in `--ink` (≥4.5:1); the shadow alone never conveys state — add a 2px `--accent` focus ring.

## Type (all via `next/font/google`)
- **Display:** Familjen Grotesk 500/600 (`Familjen_Grotesk`), tracking -0.02em at large sizes. The wordmark is set in it (600, outlined to paths).
- **Body:** Instrument Sans 400/500 (`Instrument_Sans`).
- **Mono (small labels, step numbers, chips):** Geist Mono 400/500 (`Geist_Mono`), uppercase, +0.06em tracking.

| Step | Mobile | Desktop | Use |
|---|---|---|---|
| display | 2.75rem / 1.0 | 5.5rem / 0.95 | hero line |
| h1 | 2.25rem / 1.05 | 4rem / 1.0 | section titles |
| h2 | 1.75rem / 1.1 | 2.75rem / 1.05 | case-study titles |
| h3 | 1.25rem / 1.2 | 1.5rem / 1.2 | card titles |
| lead | 1.125rem / 1.5 | 1.375rem / 1.45 | manifesto, intros |
| body | 1rem / 1.6 | 1.0625rem / 1.6 | text |
| small | 0.875rem / 1.5 | 0.875rem / 1.5 | meta |
| label (mono) | 0.75rem / 1.3 | 0.75rem / 1.3 | eyebrows, chips |

## Radius & shadow
- Radius: `xs 6` · `sm 10` · `md 16` · `lg 24` · `xl 36` · `pill 999` px; `--radius-tile: 31.25%` reproduces the mark's corner (20/64) for square tiles.
- Neumorphism (small controls only, on `--surface`):
  - Light: highlight `#FFFFFF`, shade `#C3C9D6`
  - Dark: highlight `#262B3A`, shade `#0E1017`
  - `--shadow-neu-out` (raised: buttons, scroll-to-top), `--shadow-neu-out-sm` (chips), `--shadow-neu-in` (inputs, pressed/active state).
- Text-heavy cards use flat `--surface-2` + `--shadow-soft` or a `--line` border — never neu shadows.

## Logo
- Files: `public/brand/logo.svg` (mark + wordmark, 280×64), `public/brand/mark.svg` (64×64), `app/icon.svg` (favicon, fixed Glaze color, lighter in dark mode).
- Logo/mark use `currentColor`; set `color: var(--ink)` normally. The dimple is a true cut-out, so the surface shows through — do not fill it.
- Mark geometry: 64-unit tile, corner radius 20, bottom-left corner sharp, dimple r=9 at (40,24). Never rotate/mirror (the sharp corner always sits bottom-left).
- Clear space: dimple diameter (18/64 of mark height) on all sides. Minimum: logo 96px wide; mark 16px.
- Don't: add gradients/outlines/shadows to the logo, recolor the wordmark separately from the mark, or set the wordmark in live text.

## Signature element — the dimple
One idea, used consistently: **a circular press into a soft tile.**
- Logo: the dimple in the mark.
- Hero 3D: matte putty tiles (one in Glaze, one tiny Kiln accent) drop in and get "pressed", each leaving a dimple, then settle into a stacked product shape. Echo once: a single tile beside the Launchpad section.
- UI: the scroll-to-top button and active chips are dimples (`--shadow-neu-in`) in the page surface; list bullets and step markers are small 8px dimples.
Everything else stays flat and quiet.
