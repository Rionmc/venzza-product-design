Field affordances: prefix and suffix text, helper text and a live character count.

**Search fields:** every search input gets a clear button as its last child: `<button type="button" class="vzf-btn" data-clear aria-label="Clear search">` with the `x` icon. It shows only while the field has text (keep a placeholder), and `bundle.js` empties the field on click or Escape, fires `input` so results reset, and returns focus. Other inputs don't get one for now.

**Family:** Forms & inputs — The workhorse of every form. Labeled, keyboard-first, and honest about state — the brand-green focus ring is the one flourish carried system-wide. Below: anatomy, four container variants, every input type, and the complete state matrix your team can reference at a glance.

**Classes used:** `.vzf`, `.vzf-label`, `.vzf-ctrl`, `.vzf-hint`, `.vzf-meta`, `.vzf-count`

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
