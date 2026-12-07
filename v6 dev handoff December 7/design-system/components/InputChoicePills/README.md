Choice pills select one or several values from a short, known list (interests, age bands, campaign tags, KPIs, moods).

**Classes used:** `.vzchoices`, `.vzchoice`, `.vzchoice-dot`, `.vzchoices-hd`, `.vzchoices-count`, `.vzchoices-hint`

### Usage
- Markup: `<button type="button" class="vzchoice" aria-pressed="false">Music</button>` inside `.vzchoices` with `role="group"` and an `aria-label`. Single-select groups use `role="radiogroup"` with `role="radio"` and `aria-checked`.
- **Selected** inverts to `--text-primary` fill. It never uses lime: lime is reserved for actions.
- **Limit:** when a group is full, set `aria-disabled="true"` on the unselected pills (not `disabled`, so they stay focusable) and show `.vzchoices-hint` if someone tries to add another. Show the count in `.vzchoices-hd`.
- **Dot:** `.vzchoice-dot` with `--dot` set to a token, for mood pills only (`--mood-<id>-1`).
- Lists come from the shared content lists; labels in sentence case.
- Not for removable values a person typed: use `.vztag` or `.vzchip` for those.
