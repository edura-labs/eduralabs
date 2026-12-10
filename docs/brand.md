# Eduralabs — brand identity (v1)

## Concept — "the pressed tile"
Eduralabs is a studio where products are shaped by hand before they are shipped. The identity borrows from a maker's bench: tiles of clay that become blocks, blocks that become products. The page itself stays bright, flat and quiet, in the Apple manner, so the work and the one 3D object carry the character; the only "glaze" is a single ultramarine used for action. The mark is one clay tile with one sharp corner (the edge where it was cut from the slab) and one round dimple (where it was pressed), and the soft-clay 3D hero shows tiles being pressed and stacked into a product.

## Color tokens
| Token | Light | Dark | Role |
|---|---|---|---|
| `--surface` | `#FBFBFD` | `#0B0C10` | page |
| `--surface-2` | `#F2F3F7` | `#16181F` | panels, cards, segmented tracks |
| `--ink` "Graphite" | `#161A2E` | `#ECEEF5` | text, logo |
| `--ink-muted` | `#4A5170` | `#A4AAC0` | secondary text |
| `--accent` "Glaze" | `#3B36D9` | `#8F8CFF` | primary CTA fill, links, focus ring, 3D highlight |
| `--accent-ink` | `#FFFFFF` | `#11122A` | text on accent |
| `--line` | `#E3E5EC` | `#262A35` | hairlines between things (decorative only) |
| `--line-strong` | `#868B9E` | `#6D7385` | control edges: inputs, outlined buttons |
| `--spark` "Kiln" | `#FF5A36` | `#FF7A5C` | **fills only** (one 3D tile, the world map's travelling light). Never text in light mode |

### WCAG contrast (computed, WCAG 2.x relative luminance)
| Pair | Light | Dark |
|---|---|---|
| ink / surface | 16.64 | 16.86 |
| ink / surface-2 | 15.51 | 15.29 |
| ink-muted / surface | 7.52 | 8.46 |
| ink-muted / surface-2 | 7.01 | 7.67 |
| accent / surface (as text) | 7.48 | 6.85 |
| accent / surface-2 (as text) | 6.97 | 6.22 |
| accent-ink / accent (button label) | 7.73 | 6.44 |
| line-strong / surface (control edge) | 3.28 | 4.13 |

Accent passes 4.5:1 as text in both themes. Every control shows its state with colour plus shape (the raised pill in a segmented control, the 2px accent ring on a focused field), never colour alone.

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
- Radius: `xs 6` · `sm 10` · `md 14` · `lg 22` · `xl 28` · `pill 999` px; `--radius-tile: 31.25%` reproduces the mark's corner (20/64) for square tiles.
- Surfaces are flat, Apple-style: cards are `--surface-2` with no shadow; controls get a 1px `--line` or `--line-strong` edge. `--shadow-soft` is kept for things that float: the active segment of a control, tiles in artwork. No neumorphism.

## Logo
- Files: `public/brand/logo.svg` (mark + wordmark, 280×64), `public/brand/mark.svg` (64×64), `app/icon.svg` (favicon, fixed Glaze color, lighter in dark mode).
- Logo/mark use `currentColor`; set `color: var(--ink)` normally. The dimple is a true cut-out, so the surface shows through — do not fill it.
- Mark geometry: 64-unit tile, corner radius 20, bottom-left corner sharp, dimple r=9 at (40,24). Never rotate/mirror (the sharp corner always sits bottom-left).
- Clear space: dimple diameter (18/64 of mark height) on all sides. Minimum: logo 96px wide; mark 16px.
- Don't: add gradients/outlines/shadows to the logo, recolor the wordmark separately from the mark, or set the wordmark in live text.

## Signature element — the dimple
One idea, used consistently: **a circular press into a soft tile.**
- Logo: the dimple in the mark.
- Hero 3D: matte clay tiles (one in Glaze, one tiny Kiln accent) drop in and get "pressed", each leaving a dimple, then settle into a stacked product shape. Echo once: a single tile beside the Launchpad section.
- UI: list bullets are small accent dots; the scroll path is a dotted line whose dots light in the accent as you scroll.
Everything else stays flat and quiet.
