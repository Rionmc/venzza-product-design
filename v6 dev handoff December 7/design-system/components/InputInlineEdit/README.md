Edit a list item in place: the card turns into its form, with one consistent action row.

**Family:** Inputs

**Classes:** `.vzedit-acts`, `.vzedit-del`

### Rule
- View row: content plus a pencil button. The pencil opens the same card as a form; only one card edits at a time.
- **New item:** primary **Add** (disabled until required fields are filled) and ghost **Cancel**, which discards the card. No Remove.
- **Existing item:** primary **Save** and ghost **Cancel**, which reverts to what was there. **Remove** sits at the far right in error text, away from Save.
- Opening another card closes the current one; an empty new card is dropped.
- Never use Remove as a way out. Cancel is the exit; Remove is the delete.

Used by key dates, highlights, quotes and the project run dates ("When it runs").
