The mood field used in editors and forms: choice pills with a colour dot, plus a link to the visual picker.

**Classes used:** `.vzmoodfield`, `.vzchoices`, `.vzchoice`, `.vzchoice-dot`, `.vzchoices-hint`, `.vzmoodfield-open`

### Usage
- **Main mood:** a `role="radiogroup"` of `.vzchoice` with `role="radio"` and `aria-checked`. Required for projects, optional for campaigns.
- **Supporting moods:** up to three, as toggle pills with `aria-pressed`. At the limit the rest get `aria-disabled="true"` and the hint shows if someone tries.
- The main mood never appears in the supporting list.
- **Colour:** only the 8px dot (`--mood-<id>-1`). Pills themselves stay neutral.
- **Open mood picker** opens `.vzmood` inside a `.vzpanel`. Picks there update these pills; Done or Esc closes it.
