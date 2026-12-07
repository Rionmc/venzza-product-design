The left rail of a full-page editor (edit project, edit campaign): sections, their completion state and overall strength.

**Classes used:** `.vzsecrail`, `.vzsecrail-str`, `.vzsecrail-grp`, `.vzsecrail-item`, `.vzsecrail-l`, `.vzsecrail-st` (`.ok`, `.warn`, `.empty`, `.changed`), `.vzsecrail-foot`, `.vzsecrail-collapse`, `.is-compact`

### Usage
- One `.vzsecrail-item` per section with `aria-current="page"` on the open one, inside `<nav aria-label="…sections">`. Each state dot carries an `aria-label`.
- **States:** complete (green tick), needs attention (warning dot), not started (empty ring), changed since publishing (small neutral dot, review mode).
- **Strength** at the top uses a neutral bar that turns green at 100%. Campaigns label it “Match quality”.
- **Compact** (`.is-compact`, 64px): icons only; only the warning dot stays. Remember the person’s choice.
- Sticky under the header; the rail scrolls on its own if it’s taller than the window.
- Not the app navigation: use `.vznav` / `.vzrail` for that.
