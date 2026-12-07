A one-line confirmation toast with an optional inline action, shown bottom centre.

**Classes used:** `.vztoast-region.bc`, `.vztoast-pill`, `.vztoast-act`

### Usage
- Place inside `.vztoast-region.bc`. Use `role="status"` so screen readers announce it.
- **Text:** past tense, one sentence (“Published.”, “Link copied”). One action at most, as `.vztoast-act`.
- **Timing:** 4 seconds without an action, 8 seconds with one; pause while hovered or focused.
- Errors and anything needing a decision use the full `.vztoast` with a status colour, or a dialog.
