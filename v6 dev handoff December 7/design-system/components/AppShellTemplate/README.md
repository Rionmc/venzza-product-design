The frame everything lives in — the icon rail, a top bar with search and account, and a scrolling content region. Here it wraps a dashboard view (KPIs + project cards); drop any template into the content area for a complete app layout.

**Family:** Templates — Working screens assembled from this kit — not mockups. Every control below is live: open menus, drag rows, pick dates, switch sections. These are the blueprints your developers lift straight into the app.

**Classes used:** `.tpl-shell`, `.tpl-shell-grid`, `.vznav`, `.vznav-head`, `.vznav-collapse`, `.vz-icon`, `.vznav-group`, `.vznav-item`, `.vznav-t`, `.vznav-div`, `.vznav-count`, `.tpl-shell-main`, `.tpl-shell-topbar`, `.tpl-shell-topright`, `.vzf`, `.tpl-shell-search`, `.vzf-ctrl`, `.tpl-iconbtn`…

### Usage
The app shell is the frame every product screen uses: `.shell` = `.vznav` sidebar + `.main` (`.topbar` 60px with hairline bottom border, then `.canvas` max 1180px).

Page anatomy inside `.canvas`: `.phdr` (h1 in `--font-marketing` 22px/600 + the one primary action), `.ptool` toolbar (pill tabs left, `.ptool__r` filters right), content (`.tblwrap` + `.vz-table`, card grids, `.vzstats`). Top bar: `.srch.tsearch` search, `.iconbtn`s with `.ndot` unread dot, avatar. The diamond motif appears as `.pj .di` (a 9px lime-outlined rotated square) marking project rows.

Build every screen from this frame; do not invent new chrome. (Preview fixes the shell height to fit the frame.)

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
