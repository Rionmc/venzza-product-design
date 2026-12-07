`.vzseg` with an icon before each label, used as toggle buttons for switching views.

**Classes used:** `.vzseg`, `.vz-icon`

### Usage
- View switches use `<div class="vzseg" role="group" aria-label="View">` with buttons carrying `aria-pressed`. Tab-like segments keep `role="tablist"` and `aria-selected`.
- Icons are 14px and optional; keep them on every segment or none.
- Remember the person’s choice (for example Cards or Compare) and keep it in the URL.
