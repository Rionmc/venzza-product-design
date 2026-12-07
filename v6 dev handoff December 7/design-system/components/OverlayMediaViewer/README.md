A full-screen viewer for photos and video. Two modes: **browse** (galleries, no actions) and **review** (`.vzviewer--review`, with a decision side panel).

**Classes used:** `.vzviewer`, `.vzviewer-hd`, `.vzviewer-t`, `.vzviewer-count`, `.vzviewer-x`, `.vzviewer-body`, `.vzviewer-stage`, `.vzviewer-arr`, `.vzviewer-media`, `.vzviewer-img`, `.vzviewer-vid`, `.vzviewer-play`, `.vzviewer-vbar`, `.vzviewer-miss`, `.vzviewer-strip`, `.vzviewer-th`, `.vzviewer--review`, `.vzviewer-side`

### Usage
- **Opens on the item clicked.** Closing (Esc or ×) returns focus to that tile and restores the page scroll.
- **Navigation:** arrows (disabled at the ends, no wrap-around), ← → keys, swipe on touch, thumbnails (`aria-current="true"` on the current one). A count (“2 of 4”) sits in the header with `aria-live="polite"`.
- **Media:** images fit without cropping (`object-fit: contain`). Video starts paused, shows `.vzviewer-vbar`, and stops when you move to another item. A missing file shows `.vzviewer-miss`.
- **One item:** hide the arrows and the strip.
- **Browse mode has no actions.** Put buying or editing actions on the page, not in the viewer.
- Always dark (`--bg-immersive`) in both themes. Under 720px the arrows hide and swipe takes over.
- `role="dialog"`, `aria-modal="true"`; focus stays inside while open.
