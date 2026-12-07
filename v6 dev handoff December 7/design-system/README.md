Venzza is an electric-lime brand on a dark, enterprise-grade product theme. Every screen is built from this system: the tokens, the `vz-` component classes in `components/bundle.css`, and the icon sprite. Nothing is invented or approximated. If something is missing, compose it from existing tokens and primitives, or propose an addition (see the last section).

## Non-negotiable rules

- **Theme.** Dark is the default: set `data-theme="dark"` on `<html>`. The light theme uses the same tokens, so switch themes by changing that attribute. Never hard-code a colour.
- **Colour.** Reference tokens only, never hex. The accent is `--cta-default` (`--lime-400`, #C8FF2C), with `--text-on-cta` on top of it. Surfaces step `--bg-canvas` → `--bg-surface-deep` → `--bg-surface` → `--bg-surface-raised`, with `--bg-inset` for wells. `--bg-surface-deep` is the default surface for sections, cards, nav and overlays; `--bg-surface` is the hover/active step and the fill for draggable or selectable items; Menus, dropdowns and popovers sit on `--bg-menu` (v2.3.2, the `--bg-surface` gray, so they read as dark panels on the canvas) with no stroke and `--shadow-3`; their items hover on `--bg-surface-raised`. `--bg-surface-raised` is otherwise for tooltips, toasts and hover steps inside floating UI. Text uses `--text-primary` / `--text-secondary` / `--text-tertiary`. Borders use `--border-subtle` / `--border-default` / `--border-strong`.
- **Type.** `--font-marketing` (Helvetica Neue) is for headings and figures, `--font-product` (system SF Pro / Segoe / Roboto) for all UI text, and `--font-mono` for labels, metadata, counts and code. Don't use any other font. System fonts only, so there is nothing to download.
- **Surfaces (v2.2).** Containers never take a stroke. A section is `--bg-surface-deep`; an item inside it is `--bg-surface`; hover mixes 4% white into the fill (`--bg-surface-deep-hover`, `--bg-surface-hover`). Lime marks only the current or primary thing.
- **Spacing and shape.** Use `--space-1…13` (2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px). Buttons and inputs take `--radius-md`. `--radius-pill` is only for chips, badges, counts and tracks, never buttons. Cards, stat tiles and dialogs take `--radius-xl`. Borders are `--bw-hairline`. Depth comes from `--shadow-1…3`. Every focus-visible state is `--focus-ring`.
- **Components.** Reuse the classes exactly: `vz-btn` (+ `--primary/secondary/tertiary/ghost/link/danger`, `sm`/`lg`), `vz-field`/`vz-label`/`vz-input`/`vz-select`/`vz-textarea`/`vz-help`, `vz-badge`, `vz-card`, `vz-alert`, `vz-table`, `vztablist`/`vztab`, `vzstat`, `vzav`, `vz-prog`, `vzdlg`, `vztoast`, `vzsteps`, `vznav`. v2.1 adds `vzchoice` (choice pills), `vz-switchrow`, `vztoast-pill`, `vzstrength-ring`, `vzpkg--tone`, `vzthumb`, `vzpanel` (full-screen panel), `vzviewer` (media viewer), `vzsecrail` (editor section rail), `vzmood` (mood picker), `vzmoodfield`, `vzkpi`, `vzdock`, `vzsecnav`, `vzpreview-bar`, `vzsp`/`vzs-` (search), `vznt-` (notifications), `vztiles`, `vzdeal`, `vzatmo`, `vzcover`, `vzmgrid`, `vzfit` (match badge), `vzmkt-` (marketplace cards and toolbar) and `vzsave-` (save to wishlist). v2.2 adds `vzbox` / `vzbox-item` (soft containers), `vzseg` (borderless segmented control), `vzst` (delivery status pill) and `vzcad` (session and month picker). Don't restyle or rename them, and don't build parallel components.
- **Layout.** Every product screen uses the app shell: the `.vznav` sidebar plus `.main` (the 60px `.topbar` and a `.canvas` up to 1180px wide). Content sits in soft containers: `--bg-surface-deep` with no stroke, items inside on `--bg-surface`, hover on `--bg-surface-deep-hover` / `--bg-surface-hover`. Hairlines are only for dividers inside tables and lists. This covers every container, floating menus and dialogs too (they keep `--shadow-3`); inputs, buttons, chips and checkboxes keep their borders. Modals, drawers and full-screen panels open over a backdrop of `--bg-overlay` plus a `--blur-overlay` (6px) blur; the scrim fades in over about 200ms and the blur itself never animates.

## Consuming

Load `components/bundle.css`. It holds `tokens.css` and `components.css` verbatim, apart from the contrast adjustments listed under Visual foundations, including `--focus-ring`, the `--signal-*` and `--mk-*` layers, and the `data-radius="tight|sharp"` previews. Then load `components/bundle.js`. It mounts the icon sprite and exposes `window.Venzza` (`mountIcons()`, `icon(name, cls)`, `icons`).

```html
<html data-theme="dark">
  <link rel="stylesheet" href="components/bundle.css">
  <script src="components/bundle.js"></script>
  <button class="vz-btn vz-btn--primary"><svg class="vz-icon"><use href="#i-plus"/></svg>New project</button>
</html>
```

## Content fundamentals

- **Voice:** direct, calm and operational. You're talking to a producer running campaigns, not selling to them. Write in second person and sentence case.
- **Buttons** start with a verb and use one or two words: "New project", "Open project", "Retry", "Delete". Put destructive actions in a dialog that names the object: "Delete project?", then "**Aurora Field Sessions** and its 4 packages will be removed. This can't be undone."
- **Labels and metadata** go in mono uppercase: `.eyebrow`, `.vz-table th`, `.kicker`. Dates look like "Oct 12 – Nov 30". Figures are compact: "480K", "2.4M", "$12.4K".
- **Status words** are short and always sit beside their colour: Published, Draft, In review, Operational, Degraded.
- **No emoji.** The only glyphs are the ✓, i and ! inside `.vz-alert .ic`.

## Visual foundations

- **Colour.** The product is neutral-first. Lime is spent sparingly, only on the primary action, the active nav item (`--cta-subtle-bg` with lime text), the current or done step, selected tab underlines, the current page and progress fills. Status colour always comes through the `--status-{success|warning|error|info}-{bg|border|solid|text}` quartets. `--signal-*` and `--mk-*` are the marketing layer. Don't use them in product UI.
- **Surfaces.** In dark: canvas is neutral-950, deep surface is neutral-925, surface is neutral-900, raised is neutral-800, and fields sit one step below their container (`--field-bg`): neutral-925 on the canvas or a surface item, neutral-950 inside a deep surface.
- **Deep surface is the default.** Every section, card and read-only container sits on `--bg-surface-deep` with a `--border-on-deep` outline: detail sections (`.tpl-card`), data and project/campaign cards, kanban columns, accordions, form cards, empty states, the side nav and the top header. Rules:
  - **Read-only tiles inside a section** (stats, channel cards, highlights) have no fill, just a `--border-subtle` outline, so they never look like buttons.
  - **Clickable deep cards** (project, campaign, marketplace cards, disclosure rows) step up to `--bg-surface` on hover and lift.
  - **Draggable or selectable items** (kanban/wishlist cards, sponsorship package cards) and an **active inline editor** stay on the lighter `--bg-surface` / `--bg-surface-raised` so they stand out from the section they sit in.
  - **Overlays** (dialogs, drawers, sheets, the date picker) use `--bg-surface-deep` too, lifted by a `--border-default` edge, `--shadow-3` and the dimmed backdrop rather than a lighter fill. **Menus, popovers, tooltips and toasts** keep `--bg-surface-raised` for option-hover contrast.
  - **Fields** (`.vz-input`, `.vz-select`, `.vz-textarea`) always use `--field-bg`, so they read as wells on any surface.
- **Type scale.** Marketing: stat value 30/700 (-0.02em), page title 22/600 (-0.02em), dialog title 19/600, card title 18/700, section title 16/700, callout title 15. Product: body 14/1.5, label 13/500, caption 12. Mono: 11px uppercase, tracked .06–.14em. Marketing display type (`--brand-display`, `--mk-display-*`) is for the marketing site only.
- **Borders and shadows.** Use a hairline `--border-subtle` for every divider and outline. `--shadow-2` goes on cards and `--shadow-3` on overlays (dialogs, drawers, toasts, FAB) and card hover. On hover, borders go up one step (`--border-strong`) and interactive cards lift 2px.
- **States.** Hover moves one surface or border step. Focus is `--focus-ring` (a 2px lime ring plus a 4px 25% lime halo). Disabled uses `--cta-disabled` / `--text-disabled`, or opacity .42 on tabs and pagination. Invalid inputs use `aria-invalid="true"`, which gives an `--error-500` border and `.vz-help.err`.
- **Mood, package and immersive colour (v2.1).** Each colour family has one job (see **Colour roles**). `--mood-<id>-1/-2` are for atmosphere and small dots only: the 8px dot on a mood pill, the picker bubbles, the onboarding glow (`--glow-neutral-1…3` before a mood is picked). `--pkg-*` mark package identity: card tint, name dot, column accent. Neither ever carries a state or an action, and lime never appears in a glow. Full-screen media sits on `--bg-immersive` in both themes, with `--media-scrim` behind any text or control on top of media. A selected or actively edited item takes `--ring-selected`; keyboard focus stays `--focus-ring`.
- **Motif.** The V mark (v2.0) and the "diamond" where its arms meet. In product UI the diamond appears as `.pj .di`, a 9px lime-outlined square rotated 45°, marking project rows.
- **Motion.** Short and functional: .12–.2s transitions, and toasts slide in. `prefers-reduced-motion` turns animation off globally.
- **Contrast.** Every text token passes 4.5:1 on canvas and surfaces in dark. In light, `--text-tertiary` is neutral-650 (5.3:1 on white, 4.95:1 on `--bg-surface`, 4.57:1 on `--bg-surface-deep`), a half-step added in v2.1 so metadata passes on every light surface while staying lighter than `--text-secondary`. Keep tertiary for metadata, never for essential copy. In light, lime text on lime fills uses `--lime-800` (≈7.3:1) and lime icons use `--lime-700`. `--status-warning-text` is warning-800 in light (≈5.7:1). Destructive menu items use `--status-error-text` in dark. These contrast adjustments were approved on 2026-10-01 (light tertiary revised in v2.1, October 2026) and are the only places the system departs from the original source CSS.

## How the Components view is organised

It follows the design library in the same order:

- **Foundations:** logo, typography, spacing and elevation, colour roles, mood colours, package colours, immersive surfaces.
- **Component families:** Buttons, Forms & inputs, Selects & menus, Dialogs & overlays, Feedback & status, Navigation, Data display. Each family has an Anatomy card, a card for every variant and state, a Tokens card and an Accessibility card.
- **Templates:** Dashboard, Project detail, Create project, App shell, Top-nav app shell, Campaigns, New campaign, Campaign board, New project, Edit project, Packages, Project onboarding, Campaign onboarding, Edit campaign, Deal flow.
- **Marketing blocks.**
- **Brand:** the expressive dialect, used for marketing surfaces only.

**Navigation model:** the top header (`.vzhdr`, see NavTopHeader) is the primary navigation going forward. Use TopNavShellTemplate for new screens. The sidebar (`.vznav`) stays available for dense tool areas, placed under the header.

Build screens by starting from the closest template and composing components exactly as their previews show: the same markup, the same classes, no new styles.

## Iconography

Use only the sprite: 108 symbols with the `i-` prefix, made up of the 46 from `icons.svg` plus the 61 your design library uses and `log-out` for the header account menu, all mounted by `components/bundle.js`. The icons are stroke icons on a 24×24 grid with a 2px stroke (`--icon-stroke`) and round caps and joins, Lucide-style. Render them as `<svg class="vz-icon"><use href="#i-name"/></svg>`. They inherit `currentColor`, so they theme automatically. Sizes are `.sm` 16px, the default 20px, and `.lg` 24px. `.vz-icon--fill` gives solid glyphs. Don't draw icons or import them from anywhere else. Filled state pairs (`star-fill`, `heart-fill`, `bell-fill`, `bookmark-fill`, `flag-fill`, `circle-fill`) mark selected or active states, and the status badges (`circle-check-fill`, `circle-x-fill`, `circle-alert-fill`, `info-fill`) knock out to `--icon-knockout`. If a screen needs an icon that isn't in the sprite, propose adding it rather than drawing one.

**Object icons.** The two core objects each own one icon, used everywhere that object appears (cards, panels, nav, empty states, illustrations):

| Object | Icon | Why |
|---|---|---|
| Campaign | `target` | A campaign is a brief — goals, audience, budget — that projects are matched against. |
| Project | `briefcase` | A project is a sponsorship opportunity: a piece of work sponsors buy into. |

Never use `target` or `briefcase` for anything else (e.g. a Goals field takes `flag`), and don't substitute other glyphs for these objects (`megaphone`, `layers`, `file-text`).

## Logo

**New in v2.0:** the standalone V mark replaces the circle badge. Use only the source SVGs in the **Logos** asset group, and never redraw the mark. The v1 files are kept in **Logos-Archived-v1** for legacy use only. In the product header the V is the Home link (see **NavTopHeader**). For forms, colorways, clear space and minimum sizes, see the **Logo** section; for what changed, see **Changelog**.

## Extending the system

### Fields on surfaces
A field always sits one step below its container (`--field-bg`, dark): neutral-925 on the canvas or a surface item, neutral-950 inside any deep surface (`.vzbox`, `.vz-card`, `.vzdlg`, `.vzpanel`, `.vzdrawer`, `.vz-modal`, `.vz-surface-deep`). A new deep container must add `.vz-surface-deep` or set `--field-bg: var(--neutral-950)`; never hard-code a field background. See the InputFieldSurfaces card.

### Tool bars and content width
Bars that hold tools for the current item (back, breadcrumb, status, actions) span the full window: back button 12px from the left edge, breadcrumb and status after it, actions 24px from the right edge. Page content below stays in its centered column. The global navigation, the tool bar and the content then read as three separate layers. Used by the project editor and the project page (owner view); campaign screens follow the same rule.

### Flow colors: campaign blue, project green
Creating a campaign uses blue (`--data-blue`, icons #8FB0EA); creating a project uses green (`--data-sage`, icons #7FC4AE). The color runs from the Home card through every wizard step: background glow, step icons, connector lines and the small eyebrow label. Lime stays for actions only (Start, Get started, Continue), so the primary button is always the brightest thing on screen.

### Editing list items
Cards edit in place. New item: Add + Cancel (discards). Existing item: Save + Cancel (reverts), Remove at the far right. Never make Remove the only way out. See InputInlineEdit.

### Adding free-form values
Use an always-visible `.vzchipfield` at the end of the chip row when adding is the main action, with type-ahead and suggested chips (`.vzchip-sug`). Use a dashed "+ Add your own" chip when presets are the main action. See InputChipField.

### Data colors
Breakdowns use the `--data-*` palette in order (blue, sand, sage, lavender, rose, gray); gender is fixed (Female rose, Male blue, Non-binary lavender). Never use lime or status colors for data. See DataPalette.

When a request can't be met with existing tokens or components, don't deviate silently. Say what is missing and propose an addition that follows the existing conventions: a `vz`-prefixed class built only from existing tokens, with states (hover, focus via `--focus-ring`, disabled) and both themes covered.
