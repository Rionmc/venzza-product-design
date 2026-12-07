Summary tiles for the top of an object page (campaign, project dashboard).

**Classes used:** `.vztiles`, `.vztile`, `.vztile-k`, `.vztile-v`, `.vztile-bar`, `.vztile-s`, `.warn`

### Usage
- Four tiles at most. Each is a link to its section; clickable tiles step up to `--bg-surface` on hover.
- Value in `--font-marketing` with its unit in `<small>`. One supporting line underneath; `.warn` adds a warning dot when the owner needs to act.
- **Budget** shows what’s left, with a bar for committed spend (green: money in signed contracts) and open offers in the line below. Never show a negative “left”: say “$X over” instead.
