Sticky in-page tabs for long pages (project page, preview, review) that track the section in view.

**Classes used:** `.vzsecnav`, `.vzsecnav-in`, `.vzsecnav-end`, `.vzsecnav-dot`

### Usage
- Sticky under the header (`top` = header height). Clicking scrolls smoothly to the section, offset by the header and tabs.
- The section in view gets `aria-current="true"`; update it on scroll.
- **Changed dot** (`.vzsecnav-dot`, review mode only) with `aria-label="Changed"`.
- `.vzsecnav-end` holds one short summary and one action (“From $50,000 · View packages”).
