Every field, every state — the reference your team checks against. Each is driven by tokens, so both themes stay correct.

**Family:** Forms & inputs — The workhorse of every form. Labeled, keyboard-first, and honest about state — the brand-green focus ring is the one flourish carried system-wide. Below: anatomy, four container variants, every input type, and the complete state matrix your team can reference at a glance.

**Classes used:** `.vzf-ctrl`, `.vz-icon`, `.vzf-hint`, `.vz-spin`

### Usage
Form fields stack a label, a control and optional help text inside `.vz-field`.

**Markup:** `<div class="vz-field"><label class="vz-label">Label</label><input class="vz-input"><span class="vz-help">Help</span></div>`. Controls: `.vz-input`, `.vz-select`, `.vz-textarea` (background `--field-bg`, border `--border-default`, hover `--border-hover`, focus `--border-focus` + `--focus-ring`).

- Required: `<span class="req">*</span>` in the label. Error: `aria-invalid="true"` on the input and `.vz-help.err`.
- Disabled: native `disabled` (fill `--bg-inset`, text `--text-disabled`).
- `.vz-field` caps at 340px; place fields in a grid for multi-column forms.
- Also in the CSS: floating-label (`.vzfloat`), affix and clearable fields (`.vzf-*`), selects/menus/combobox (`.vzsel-*`, `.vzopt`), token input (`.vztok`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
