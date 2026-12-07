Switch between views in the same context. Underline for page-level, pill for compact toggles. Click or use ← / →.

**Family:** Navigation — How people move through a product — switching views, tracking where they are, and stepping through flows. Everything here is live and keyboard-navigable (arrow keys move between tabs).

**Classes used:** `.vztablist`, `.vztab`, `.vz-icon`, `.vztabpanel`

### Usage
Tabs switch between views of the same object; `.vztablist` of `.vztab` buttons with `aria-selected`.

- Line tabs (default): lime `--lime-400` underline on the selected tab; optional `.tcount`.
- Pill / segmented: `.vztablist.pill` — for view toggles (List/Board), not for page sections.
- Vertical tabs exist in the CSS for settings pages. Use `role="tablist"`/`role="tab"`.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
