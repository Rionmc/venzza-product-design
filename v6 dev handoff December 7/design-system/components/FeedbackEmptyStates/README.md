An empty screen is an invitation to act, not a dead end. Icon, one line of orientation, and the single action that fills it — written in the interface’s voice. Three registers below: a full section, a compact in-card state, and a no-results state after a filter.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vzempty`, `.vzempty-ic`, `.vz-icon`, `.vzempty-actions`, `.vz-btn`, `.vz-btn--primary`, `.vz-btn--ghost`, `.vzempty-2up`, `.vz-btn--secondary`

### Usage
Empty states explain why a region is empty and offer the next step; `.vzempty` (dashed `--border-default`, `--bg-surface`).

**Markup:** `.vzempty-ic` (icon disc), `h4`, `p` (≤40ch), `.vzempty-actions`. Variants: `.compact` inside cards, `.plain` for solid-bordered raised panels. One primary action max.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
