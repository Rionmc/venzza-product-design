Show how far along something is — an upload, a multi-step form, an overall completion. Linear for inline and in-row; the ring for a compact, glanceable percent. Determinate whenever you know the total; indeterminate only when you truly don’t.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vzprog`, `.vzprog-top`, `.vzprog-track`, `.vzprog-fill`, `.vzring`, `.vz-icon`

### Usage
Progress bars show determinate completion; `.vz-spin` shows indeterminate loading.

**Markup:** `<div class="vz-prog" role="progressbar" aria-valuenow="64"><i style="width:64%"></i></div>` (the fill width is the value; lime `--lime-400` on `--bg-inset`). Also in the CSS: progress ring (`.vzring`) and checklist progress (`.vzchk-*`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
