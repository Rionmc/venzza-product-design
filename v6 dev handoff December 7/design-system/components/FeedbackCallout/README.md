Emphasis inside body content — a tip, note, or caution that shouldn’t be missed.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vzcallout`, `.vz-icon`

### Usage
Callouts highlight a tip or an assistive feature inside a flow; `.vzcallout` (add `.warn` for cautionary).

**Markup:** `<div class="vzcallout"><span class="co-ic">icon</span><div><h4>Title</h4><p>Body</p></div></div>`. Ground `--bg-inset`; icon in lime. Not for errors — use Alert.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
