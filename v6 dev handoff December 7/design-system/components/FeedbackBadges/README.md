Badges label status or category; closable tags hold user-entered values.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vz-badge`, `.vz-badge--solid`, `.vz-badge--lime`, `.vz-badge--neutral`, `.vz-badge--success`, `.vz-badge--warning`, `.vz-badge--error`, `.vztag`, `.vz-icon`

### Usage
Badges label an object's status or category; `.vz-badge` + one modifier, `--radius-pill`.

- `--success / --warning / --error`: status (`--status-*-bg/-border/-text`). `--neutral`: draft/inactive. `--lime`: new/highlight (`--cta-subtle-bg`). `--solid`: the loudest, lime fill — one per view.
- Keep text to one or two words; never use a badge as a button.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
