Reposition a cover image inside its frame, with crop previews and a resolution check.

**Classes used:** `.vzcover`, `.vzcover-bar`, `.vzcover-frame`, `.vzcover-hint`, `.vzcover-warn`, `.vzseg`

### Usage
- Store the focal point as `focalX` and `focalY` (0–100) and apply it as `background-position` (or `object-position`). The hint shows until the first drag.
- **Keyboard:** the frame is focusable (`role="slider"`); arrow keys move 2%, Shift+arrow 10%. `aria-valuetext` describes the position.
- **Previews:** Page, Card and Mobile show the same focal point in each crop.
- **Low resolution:** under 1600px wide, show `.vzcover-warn`; still allow saving.
- Reset returns to the centre. Done commits.
