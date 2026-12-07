Picks which session or month a list shows. Placed once above the list it controls.

**Family:** Navigation

**Classes used:** `.vzcad`, `.vzcad-l`, `.vzcad-c`

### Usage
`<div class="vzcad" role="group" aria-label="Session"><span class="vzcad-l">Now</span><button class="vzcad-c past" aria-pressed="false">1</button>…<button class="vzcad-c now" aria-pressed="true">3</button><button class="vzcad-c" aria-pressed="false">4</button></div>`

- Past: `.past`, filled gray. Current: `.now`, lime number with a dimmed lime stroke. Upcoming: no class, dashed stroke.
- Selected: `aria-pressed="true"`, white stroke (the current one keeps its lime number).
- `.inm` adds a small dot to sessions that fall in the selected month.
- The label says Now, Past or Upcoming for the selected chip.
- Delivery status never changes these styles.
