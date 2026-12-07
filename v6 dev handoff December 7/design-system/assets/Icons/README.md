# Icons

The 46 symbols from `design-system/icons.svg`, one file each for browsing. These single-ink copies are drawn in `--neutral-500` (#8E959C) because `<img>` can't inherit colour. In product, always use the sprite through `<svg class="vz-icon"><use href="#i-name"/></svg>`. `components/bundle.js` mounts it, and the icon inherits `currentColor`.
