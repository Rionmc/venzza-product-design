A container for a single subject — static, whole-card interactive, or with a media header.

**Family:** Data display — Surfaces for showing content and records — cards, metrics, tables, lists, and people. The table below is live: click a column header to sort, and the checkboxes to select.

**Classes used:** `.vz-card`, `.vz-stack`, `.vz-avatar`, `.vz-badge`, `.vz-badge--success`, `.vz-btn`, `.vz-btn--secondary`

### Usage
Cards group one object's summary on `--bg-surface-deep` with `--radius-xl`, no border and no shadow (v2.2); interactive cards hover to `--bg-surface-deep-hover`. For lists of items inside a section, use `.vzbox` (FoundationSurfaces).

**Markup:** `<div class="vz-card"><div class="body"><div class="kicker">…</div><h3>…</h3><p>…</p></div><div class="foot">…</div></div>`. Add `.interactive` when the whole card navigates (hover lift, focus ring). Max width 340px; lay out in a grid. For domain objects prefer the organisms: CampaignCard, project card (`.vzpc`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
