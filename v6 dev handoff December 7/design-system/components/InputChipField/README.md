Add free-form values to a chip row: an always-visible rounded field at the end of the row, type-ahead suggestions, and dashed suggested chips.

**Family:** Inputs

**Classes:** `.vzchipfield`, `.vzchipfield-menu`, `.vzchip-sug`

### Rule
- The field is always visible when adding is the main action (places). Use a dashed "+ Add your own" chip instead when presets are the main action and custom values are a side option (moods).
- Suggestions load as you type, matching from the start of any word, ignoring accents; up to 6. The first is highlighted: Enter adds it, arrows move, Escape clears. The field stays focused for the next entry.
- **Verified places only.** Every value must resolve to a real place from the places API, which also sets the casing and format ("miami fl" becomes "Miami, FL"). No free-text fallback.
- No exact match: offer the closest place, "Did you mean San Diego, CA?". Nothing close: a muted line, "No places match “…”. Check the spelling." Never an empty menu.
- **Suggested chips** (`.vzchip-sug`, dashed) sit under a faint divider with a short source label ("Suggested for Indio, CA"). One tap moves a chip into the row; the row hides when none are left. In an empty state they are the starting point.
- **Paste a list:** an icon button (clipboard, tooltip "Paste a list") at the top right of the card opens an inline panel with a textarea. Accepts one per line, commas, tabs or semicolons (a spreadsheet column works); "City, ST" pairs stay together and names match known places ("Austin" becomes "Austin, TX"). The preview has three states: found (plain chip, added), close match (amber chip "austn → Austin, TX?", tap to accept) and not found (red, struck through, skipped, with a short note). Duplicates are struck through in gray. The button counts only verified places: Add N places + Cancel.
- Accessibility: input `role="combobox"` with `aria-expanded` and `aria-activedescendant`; options `role="option"` with `aria-selected`. Options take `pointerdown` preventDefault so the field keeps focus.
- Production: suggestions come from a places API (Google Places, Mapbox); nearby suggestions from the project's location.
