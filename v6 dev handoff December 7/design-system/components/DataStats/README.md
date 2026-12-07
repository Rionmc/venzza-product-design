A single number with context and trend — the building block of dashboards.

**Family:** Data display — Surfaces for showing content and records — cards, metrics, tables, lists, and people. The table below is live: click a column header to sort, and the checkboxes to select.

**Classes used:** `.vzstats`, `.vzstat`, `.vz-icon`

### Usage
Stat tiles show one KPI each; `.vzstat` inside a `.vzstats` auto-fill grid.

**Markup:** `.k` (icon + label, `--text-tertiary`), `.v` (value, marketing 30px/700), `.d` (delta; add `.up`/`.down`). Values are real numbers with units — no filler stats. On detail pages tiles sit on `--bg-surface` so the raised tile reads.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
