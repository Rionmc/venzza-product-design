A thumbnail cell for table and list rows that open media (deliverables, gallery items).

**Classes used:** `.vzthumbcell`, `.vzthumb`, `.vzthumb-n`, `.vzthumb-play`

### Usage
- The thumbnail must be the item that opens when the row is clicked. If a row has several versions, show the one under review, else the latest with media.
- `.vzthumb-n` shows the image count when there is more than one. `.vzthumb-play` marks video.
- No media yet: put the deliverable type’s icon inside `.vzthumb` (`mail`, `image`, `video`, `link`).
- Count and play overlays sit on `--media-scrim` so they read on any image.
