A ring version of Strength for an editor’s Overview.

**Classes used:** `.vzstrength-ring`, `.vzstrength-ring-v`, `.full`

### Usage
- The ring uses an SVG circle (r 40, stroke 8) with `stroke-dasharray` = circumference and `stroke-dashoffset` = circumference × (1 − value).
- **Colour:** `--text-primary` while in progress; add `.full` at 100% for `--status-success-solid`. Never lime.
- **Wording:** projects say “Project strength”, campaigns say “Match quality”. The text under the title names what to do next.
- Label it for assistive tech: `role="img"` and `aria-label="Project strength 70%"`.
- The bar version (`.vzstrength`) stays for the create flow.
