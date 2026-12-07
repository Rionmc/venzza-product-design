Click Project, Environment, or Updated to sort. Use the checkboxes to select rows — the footer tracks the count.

**Family:** Data display — Surfaces for showing content and records — cards, metrics, tables, lists, and people. The table below is live: click a column header to sort, and the checkboxes to select.

**Classes used:** `.vzdt-wrap`, `.vzdt`, `.vzdt-check`, `.vz-check`, `.vzdt-sort`, `.vz-icon`, `.vz-badge`, `.vz-badge--success`, `.vz-btn`, `.vz-btn--ghost`, `.vz-badge--warning`, `.vz-badge--error`, `.vz-badge--neutral`, `.vzdt-foot`, `.vzdt-count`, `.vzpage`

### Usage
Tables list comparable records; `.vz-table` with mono uppercase headers and hairline row dividers.

**Markup:** a plain `<table class="vz-table">` with `thead`/`tbody`. Row hover uses `--bg-surface`. In pages wrap in `.tblwrap` for horizontal scroll. Sortable/selectable data tables use `.vzdt`; comparison grids use `.vzmx`. Right-align numbers (`.tar`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
