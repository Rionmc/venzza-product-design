The app frame for top navigation: `.vzhdr` above a `main.canvas` (max-width 1180px, matching `.vzhdr-in`), so the header and content edges line up.

**Use it** when a product area needs few top-level sections and lots of horizontal room, which is the planned default. Inside the canvas, the page anatomy is the same as AppShellTemplate: `.phdr` (an h1 and the one primary action), then a toolbar, then content.

**Sidebar:** for dense tool areas, you can still put the sidebar layout (`.shell` with `.vznav`) under the header. In that case, drop `.vznav-head`, because the brand lives in the header.
