# Logo

> **New in v2.0.** The V now stands on its own. The v1 circle badge is retired and kept in the **Logos-Archived-v1** asset group for reference (see Archive, below).

The Venzza mark is a geometric **V** whose two arms meet in a **diamond**: the point where brands, creators and ideas converge. Its idea is still **Connection · Alignment · Value**. Every placement uses the exact source SVGs in the **Logos** asset group. Never redraw, re-space or approximate the mark.

## The forms

| Form | Files | Use |
|---|---|---|
| Horizontal lockup (default) | `venzza-horizontal-black.svg` / `-white.svg` | Marketing headers, footers, documents, most placements |
| Stacked lockup | `venzza-stacked-black.svg` / `-white.svg` | Narrow or square spaces, splash screens |
| Mark | `venzza-mark-black.svg` / `-white.svg` | Product header (the Home link), avatars, social, favicon |
| App icon | `venzza-app-icon.svg` | Store and home-screen tiles: ink V on a lime tile |

Black (`--logo-ink`, #0A0A0B) is for light grounds and white (`--logo-white`) for dark grounds. These two cover almost every placement.

## Colorways

| Colorway | Files | Ground | Use |
|---|---|---|---|
| Lime | `venzza-horizontal-lime.svg`, `venzza-stacked-lime.svg`, `venzza-mark-lime.svg` | Dark | Brand moments: hero, social, merch |
| Lime mark + ink wordmark | `venzza-horizontal-lime-mark.svg`, `venzza-stacked-lime-mark.svg` | Light | Brand moments on paper or light surfaces |
| Slate mark + ink wordmark | `venzza-horizontal-slate-mark.svg`, `venzza-stacked-slate-mark.svg`, `venzza-mark-slate.svg` | Light | Quiet placements: partner pages, legal, print |
| Gradient | `venzza-horizontal-gradient.svg`, `venzza-stacked-gradient.svg`, `venzza-mark-gradient.svg` | Dark | Brand moments only. A silver fade, brightest top right and coolest at the diamond |

Tokens: `--logo-lime` (= `--lime-400`), `--logo-slate` (= `--neutral-600`), `--logo-gradient-start` / `-mid` / `-end`. No other colors. The gradient needs at least 24px; below that, or in one-color print, embroidery and favicons, use a flat file.

## Construction

- **Two arms:** mirror images, each a slanted bar from the top edge to the center line.
- **Diamond:** where the arms intersect. It is part of the V, not a separate shape, so its spacing never changes.
- **Field:** 410 × 424. The lockups already encode the mark-to-wordmark spacing; always use the files.

## Clear space and minimum sizes

- Keep **1 diamond width** (about a quarter of the mark's width) clear on all four sides.
- Minimums: mark **16px** (favicon, flat only); horizontal lockup **20px** tall; stacked lockup **48px** tall; anything gradient **24px**.

## In the product header

The V mark is the **Home link** and replaces the house icon. See **NavTopHeader**.

- 28px tall, inline SVG with `fill: currentColor`.
- Rest: `--logo-header` (neutral-400 on dark). Hover: `--logo-header-hover` (full white). On Home: `--logo-header-active` (lime; lime-700 in the light theme), set with `aria-current="page"` on `.vzhdr-brand`.
- Option, not default: `data-mark="gradient"` on `.vzhdr` shows the gradient at rest. Hover and Home behave the same.

## Incorrect usage

Never stretch, distort, rotate, recolor outside the colorways above, add effects, re-space the diamond, or place the mark where it loses contrast.

## Archive (v1)

The original **V inside a perfect circle** badge, with its symbol, knockout, wordmark, V glyph and app icon, is retired as of v2.0. Its files are unchanged in the **Logos-Archived-v1** asset group, so existing links keep working. Use them only for legacy materials still in circulation, never in new work.
