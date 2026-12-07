A clear hierarchy — primary for the main action, secondary/tertiary for alternatives, ghost and text for low-emphasis, destructive for irreversible actions.

**Family:** Buttons — Buttons carry intent. One primary action per view — the electric-green CTA — with everything else stepped down in weight so the eye always knows where to go. Below: anatomy, the full variant hierarchy, sizes, the complete state matrix, icon and compound buttons.

**Classes used:** `.vz-btn`, `.vz-btn--primary`, `.vz-btn--secondary`, `.vz-btn--tertiary`, `.vz-btn--ghost`, `.vz-btn--link`, `.vz-btn--danger`, `.vz-icon`

### Usage
Buttons trigger actions; `.vz-btn` plus exactly one variant modifier.

**Markup:** `<button class="vz-btn vz-btn--primary">Label</button>`; sizes `sm` (32px) and `lg` (48px), default 40px. Icon: put `<svg class="vz-icon"><use href="#i-plus"/></svg>` before the label. Floating action: `.vz-fab` (+ `sm`), icon only, needs `aria-label`.

- `--primary` (lime `--cta-default`, `--text-on-cta`): the ONE main action per view.
- `--secondary` (outline `--border-default`): companion actions. `--tertiary`: subtle filled neutral. `--ghost`: toolbar/low emphasis. `--link`: inline, `--text-link`.
- `--danger` (`--error-500`): destructive confirm only, usually inside a dialog.
- Shape is `--radius-md`, never `--radius-pill`. Focus uses `--focus-ring`. Disabled via the `disabled` attribute (or `aria-disabled="true"`).
- **Edit actions** (“Edit project”, “Edit campaign”) are `--secondary`, never `--primary`: editing is a companion to the page, not its main action (v2.1).
- Also in the CSS: split button, joined button group (`.vz-btngroup`), loading state.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
