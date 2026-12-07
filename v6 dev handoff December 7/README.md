# Venzza handoff · Campaigns, Projects and Sponsorships

Design handoff for the Venzza sponsorship product: the sponsor side (campaigns, finding and negotiating with projects, running deliverables) and the creator side (projects, packages, sponsor requests, delivering on a sponsorship).

## Start here

**Open `index.html` in a browser.** Double-click works: the index and the clickable prototype run straight from the folder, no Claude and no server needed. To share a link instead, turn on GitHub Pages (repo Settings › Pages › Deploy from branch › `main`, folder `/ (root)`) and send `https://<org>.github.io/<repo>/`.

What you get:

| What | Where |
|---|---|
| Handoff index (every screen, screenshots, docs) | `index.html` |
| Clickable prototype, both roles | `prototype/` (starts at `prototype/Start.dc.html`) |

In the prototype, normal links mean the browser's back and forward work, and every screen has a **Prototype** button (bottom-right) to jump between sponsor and creator flows, first-time and empty states, or back to the handoff index. "Open live" on any index page opens that exact screen.

Also on claude.ai (optional, needs access from Orion): the design canvas https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt and the Venzza Design System https://claude.ai/artifact/XMVMd9kiQfgnatsXwaQpeL.

## What's in this repo

```
index.html           the handoff index (open in a browser)
README.md            this file
CLAUDE.md            instructions for a coding agent (read order, rules)
screens.json         index of all 106 screens and states: id, flow, role, state, screenshot, live link, source board
docs/
  DECISIONS.md       every UI and product decision (surfaces, nav, controls, editors, project statuses, flows)
  FLOWS.md           main journeys step by step, with screen ids
  SCREENS.md         the screen index as a table
design-system/       Venzza Design System v2.4.1, complete
  README.md          rules (start here)
  CHANGELOG.md       what changed; 2.2–2.4.1 matter most for these flows
  tokens.json        tokens
  design-system.json components and rules as JSON
  components/        bundle.css, bundle.js, index.d.ts, and a README + preview.html per component
  *.md               brand, logo, motion, voice, templates, content lists
screenshots/         1440×900 WebP of every screen (first viewport); thumbs/ for the index
prototype/           the runnable prototype: screens (.dc.html), shared CSS, the DS copy it uses, support.js (the design runtime, includes React), resources.js (the screens bundled so it runs from a double-click), sample images in _blob/
```

## How to use it

1. Open the prototype and click through both roles.
2. Read `docs/DECISIONS.md` once end to end. It is the source of truth for behavior; screenshots show the look.
3. Build from the Design System tokens and component classes in `design-system/`.
4. For any screen, find it in `screens.json` (or the index) to get its screenshot, live link and source board.

## Notes

- The prototype is a design artifact, not production code. Use it for structure, copy, states and exact CSS values; build the product in your own stack.
- Sample data is illustrative.
- Open questions for dev are listed at the end of `docs/DECISIONS.md` (project status automation, a creator Campaigns list).
