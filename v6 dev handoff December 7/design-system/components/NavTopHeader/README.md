The top header is Venzza's primary navigation: `.vzhdr` › `.vzhdr-in` (a 60px row in a centered 1180px container), holding the brand, `.vzhdr-nav` and `.vzhdr-end`.

**Markup**
- **Brand (new in v2.0):** `a.vzhdr-brand` is the **Home link** and holds the V mark as an inline `svg.vzhdr-mark` (viewBox 0 0 410 424, paths filled `currentColor`, 28px tall). It replaces both the v1 circle symbol and the icon-only house link, so there is no `.vzhdr-link.icon` any more. Colors: `--logo-header` at rest, `--logo-header-hover` on hover, the brand no longer takes `aria-current` (v2.2). Option: `data-mark="gradient"` on `.vzhdr` uses the gradient at rest (include the `#vzhdr-mark-grad` defs once on the page).
- **Nav:** `a.vzhdr-link` section items: **Home**, Campaigns, Projects, Marketplace (v2.2 brings Home back as the first link). Mark the current page with `aria-current="page"`, which gives it `--text-primary` at 600 weight and a `--cta-default` underline (`--bw-thick`) on the bar's bottom edge. On Home, the Home link is current like any other section. The brand still links Home but no longer carries the current state.
- **Count:** `span.vzhdr-count` inside a link: lime on `--text-on-cta`, mono 11px. Give it an `aria-label` such as "2 new".
- **End:** `label.vzhdr-search` (icon + `.vz-input` + a clear `button.vzf-btn[data-clear]` with the `x` icon and `aria-label="Clear search"`), then `button.iconbtn.vzhdr-search-btn` (narrow screens only; never shown next to the full field), then `button.iconbtn` + `.ndot` for notifications, `.vzhdr-div`, and the account menu (see NavTopHeaderMenu).

**Tokens:** bar `--bg-surface-deep` with no bottom border (it sits one half-step above the canvas); links `--text-secondary` → `--text-primary`; focus is an inset `--border-focus` ring on links and `--focus-ring` on buttons.

**Clear:** the x shows only while the field has text (CSS `:placeholder-shown`, so keep a placeholder). Clicking it, or pressing Escape in the field, empties the field, fires `input` so results reset, and returns focus to the field. Any field with a `[data-clear]` sibling gets this from `bundle.js`.

**Exception:** the header search field and the account trigger use `--radius-pill`, following the design reference. Every other input keeps `--radius-md`.

**Responsive:** the header is a size container, so it adapts to its own width, not the viewport. At 900px and below, search collapses to an icon button and the account trigger shows only the avatar. At 640px and below, the nav scrolls horizontally and the divider hides.

**Rules:** keep to 3–5 section links. Use exactly one `aria-current`, always on a section link (Home included). Use counts only for things that need attention, not totals. It can sit alone (see TopNavShellTemplate) or above the sidebar layout.
