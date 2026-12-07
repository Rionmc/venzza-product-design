The visual picker for one main mood and up to three supporting moods, used in onboarding and opened from the editors.

**Classes used:** `.vzmood`, `.vzmood-stage`, `.vzmood-b`, `.vzmood-breathe`, `.vzmood-orb`, `.vzmood-gloss`, `.vzmood-ring`, `.vzmood-l`, `.vzmood-tag`, `.vzmood-mk`, `.vzmood-sum`, states `.is-main`, `.is-support`, `.is-shake`

### Usage
- **Layout:** a hexagonal grid around the centre, 118px between neighbours (first ring at 118px, outer ring at 204px on the diagonals and below). Set `--x`, `--y` (offset from centre) and `--s` (size) per bubble: centre 124px, first ring 104px, outer ring 88px. Put the suggested moods (from the project’s or campaign’s category) in the centre and first ring.
- **Surface:** on `--bg-immersive` add `.is-immersive` (white labels and rings). On a page background (onboarding), leave it off: labels, rings and the summary follow the theme until a bubble is hovered or picked.
- **Colour:** `--c1` / `--c2` from the mood tokens. Bubbles are flat (16% fill and a hairline ring) until hover or selection, then solid with gloss. Always on `--bg-immersive`.
- **Picking:** the first click sets the main mood (solid white ring, “Main” tag). Further clicks add or remove supporting moods (dashed ring). A fourth supporting pick shakes and doesn’t apply. “Make main mood” swaps a supporting mood into the main slot.
- **Summary** under the bubbles: “Euphoric main · Energetic · Artsy · 2 of 3 supporting · Start over”, kept clear of the bubbles.
- **Motion:** a slow breathing drift; off under `prefers-reduced-motion`.
- **Accessibility:** each bubble is a button with `aria-pressed`; the summary is `aria-live`. The pills in the Mood field are the non-visual alternative.
