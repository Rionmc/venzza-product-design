Inline, in-context messages tied to a specific area. Signalled by colour and icon.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vz-alert`, `.vz-alert--success`, `.vz-icon`, `.vz-icon--fill`, `.vz-alert--info`, `.vz-alert--warning`, `.vz-alert--error`

### Usage
Alerts are persistent inline messages within content; `.vz-alert` + `--info | --success | --warning | --error`.

**Markup:** `<div class="vz-alert vz-alert--success"><span class="ic">✓</span><div><b>Title</b>Message.</div></div>`. The `.ic` disc uses `--status-*-solid`. Use for form- or section-level results; for page-wide notices use Banner, for transient confirmations use Toast.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
