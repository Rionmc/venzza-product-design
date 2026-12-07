A field always sits one step below whatever it is on, so it never matches its background (dark theme).

**Family:** Inputs

**Token:** `--field-bg`

### Rule
- Default (canvas, `--bg-surface` items such as `.vzbox-item`, `.vz-surface`): `--field-bg` is **neutral-925**.
- Inside a deep surface (`.vzbox`, `.vz-card`, `.vzdlg`, `.vzpanel`, `.vzdrawer`, `.vz-modal`, `.vz-surface-deep`): `--field-bg` drops to **neutral-950**.
- Light theme is unchanged (`--bg-surface-raised`). Inputs keep their border for affordance.

### Porting a new container
Any new container on `--bg-surface-deep` must set the field one step below it: add `.vz-surface-deep`, or set `--field-bg: var(--neutral-950)` on the container. A new container on `--bg-surface` sets `--field-bg: var(--neutral-925)` (or add `.vz-surface`). Never hard-code a field background.
