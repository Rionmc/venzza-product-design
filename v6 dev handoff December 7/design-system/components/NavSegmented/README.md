A borderless segmented control for switching what a page shows. The selected option is a filled chip; the others are plain text.

**Family:** Navigation

**Classes used:** `.vzseg`

### Usage
`<div class="vzseg" role="group" aria-label="…"><button aria-pressed="true">All</button><button aria-pressed="false">Session</button>…</div>`

- No icons, no outer border or track.
- Show only options that have content; with one option left, hide the control.
- One control changes one thing. Don't combine a filter and a layout change.
