The read-only gallery grid on project pages. Each tile opens the media viewer (`.vzviewer`, browse mode).

**Classes used:** `.vzmgrid`, `.vzmgrid-btn`, `.vzmgrid-play`, `.vzmgrid-dur`

### Usage
- Layout: the first item spans two rows; with exactly four items the last spans two columns. Two columns under 720px.
- Each tile is a button labelled with what it opens (“Open photo: …”, “Play video: …”). Captions sit on `--media-scrim`.
- Video tiles show `.vzmgrid-play` and the length in `.vzmgrid-dur`.
- Clicking opens `.vzviewer` at that item; closing returns focus to the tile.
- For editing a gallery (upload, reorder, delete), use `.vzgal`.
