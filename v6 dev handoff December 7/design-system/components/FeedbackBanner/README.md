Page-level, persistent context. Dismissible where the message isn’t critical.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vzbanner`, `.vzbanner--info`, `.vz-icon`, `.vzbanner--warning`, `.vz-btn`, `.vz-btn--secondary`, `.vzbanner--lime`, `.vz-btn--primary`

### Usage
Banners carry page- or account-level notices across the top of content; `.vzbanner` + `--info | --success | --warning | --error | --lime`.

**Markup:** `<div class="vzbanner vzbanner--info"><svg class="vz-icon">…</svg><span class="bt">Message</span><button class="bx" aria-label="Dismiss">…</button></div>`. `--lime` is the brand announcement style (neutral-950 ground, `.accent` word in lime) — at most one on a page.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
