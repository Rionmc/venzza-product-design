The primary navigation for an app — grouped sections, icons, counts, and one clear active item.

**Family:** Navigation — How people move through a product — switching views, tracking where they are, and stepping through flows. Everything here is live and keyboard-navigable (arrow keys move between tabs).

**Classes used:** `.vzsb`, `.vzsb-head`, `.vzsb-toggle`, `.vz-icon`, `.vzsb-item`, `.vzsb-divider`

### Usage
The app-shell sidebar (`.vznav`, 264px, `--bg-surface-deep`, no border) is the primary navigation; `.collapsed` shrinks it to a 76px icon rail; icons keep a fixed axis and the collapse button stays at the left.

Parts: `.vznav-head` (brand logo slot `.brandlogo` + `.vznav-collapse`), `.vznav-group` of `.vznav-item` (icon + `.vznav-t` + optional `.vznav-count`), `.vznav-div`, `.vznav-foot` (avatar + `.vznav-who`). Active item: `.active` → soft `--bg-surface` fill with primary text (v2.2; no lime).

The `.brandlogo` slot holds the horizontal lockup twice — `.logo-on-light` (ink) and `.logo-on-dark` (white) — and the CSS shows the right one per theme. In pages `.vznav` is sticky and 100vh tall (the preview sets it static to fit the frame). Legacy/compact variants: `.vzsb` sidebar, `.vzrail` icon rail.

### Item rail (v2.4) · campaign and project screens
Inside an item (a campaign, a project editor), the side rail is two floating cards inset 12px, docked to the window: `.vzir` (sticky, exactly the visible height below the header, never longer than the window).

- **Identity card** `.vzir-id`: a 40px mark `.vzir-mk` in the item's flow color (campaign blue, project green), the name (up to two lines) and a status dot + short meta line. Keep it light: no meters in the campaign card (budget committed lives at the top of Brief & budget); the project editor keeps its strength meter `.vzir-meter` because it drives the editing work.
- **Nav card** `.vzir-nav`: `--bg-surface-deep`, radius 20px, items 36px tall, mono section labels, one hairline only where the work tools end (above Negotiations). Only this list scrolls if the window is short.
- **Collapse** `.vzir-col` is pinned to the bottom of the nav card, in the same place on every item.
- **Header row:** back arrow + breadcrumb ("Campaigns › Dashboard") on one line, vertically centered; the item's title lives in the identity card, not the header.
- **Collapsed** (`.vzir.collapsed`, 80px): one centered column of 40px icons; the mark and every icon get a tooltip with their name; badges sit in the icon's corner.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
