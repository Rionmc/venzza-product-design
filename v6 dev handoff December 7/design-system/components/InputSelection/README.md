Selection controls: checkbox (incl. indeterminate), radio, switch and the segmented control.

**Family:** Forms & inputs — The workhorse of every form. Labeled, keyboard-first, and honest about state — the brand-green focus ring is the one flourish carried system-wide. Below: anatomy, four container variants, every input type, and the complete state matrix your team can reference at a glance.

**Classes used:** `.vz-check`, `.vz-switch`, `.vzseg`

### Usage
Checkboxes select independent options; `.vz-check` wraps a native checkbox and its label.

**Markup:** `<label class="vz-check"><input type="checkbox"> Label</label>`. Accent is `--lime-500` via `accent-color`. Use for multi-select and consent; use Switch for instant on/off settings.

### Usage
Switches toggle a setting that applies immediately; `.vz-switch` with a hidden checkbox and `.track`.

**Markup:** `<label class="vz-switch"><input type="checkbox" aria-label="Setting"><span class="track"></span></label>`. On = `--lime-400` track. Always give an accessible name (visible text beside it or `aria-label`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
