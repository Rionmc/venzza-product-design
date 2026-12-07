The account menu in the top header: a `.vzpop.vzhdr-menu` whose trigger is `button.vzhdr-acct`, and whose panel is `.vzpop-panel.menu.right`.

**Trigger:** a `.vzav.sm.c` avatar (initials), `span.name`, then the `chevron-down` icon. It's transparent at rest, and fills with `--bg-surface-raised` (`--radius-pill`) on hover and while open. Set `aria-haspopup="menu"` and `aria-expanded`.

**Items:** `div.vzopt[role=menuitem]`, each with a 16px icon (`.vz-icon.sm`, `--text-tertiary`):
- Settings uses `settings`.
- Analytics uses `chart-bar`.
- Sign out uses `log-out`, placed after a `.vzsep`.

Sign out isn't destructive, so it doesn't take `.danger`.

**Behaviour:** the panel aligns to the trigger's right edge. Esc and outside-click close it, and arrow keys move between items, as on every `.vzpop` menu.
