A large overlay for a focused task that keeps the page underneath in context.

**Classes used:** `.vzpanel-scrim`, `.vzpanel`, `.vzpanel-hd`, `.vzpanel-ht`, `.vzpanel-x`, `.vzpanel-tools`, `.vzpanel-body`, `.has-side`, `.vzpanel-main`, `.vzpanel-side`, `.vzpanel-ft`

### Usage
- **When:** the task needs more than a dialog (search, a grid, a side list) but the person should return to the same page and scroll position. Use `.vzdlg` for a question; use a new page for a long journey.
- **Structure:** header (eyebrow with the parent object, title, one-line purpose, close), optional tools row, body (main + optional 300px side), footer (a running summary on the left, the commit action on the right).
- **Placement:** fixed 32px from the top and bottom, 40px from the sides, over `.vzpanel-scrim`. Full screen under 720px; the side column hides.
- **Behaviour:** `role="dialog"`, `aria-modal="true"`, labelled by its title. Focus moves to the panel on open and stays inside; Esc and × close it and return focus to the button that opened it. The page underneath doesn't scroll.
- Changes inside apply as they're made (an item added to the wishlist is added). The footer’s action only closes.
