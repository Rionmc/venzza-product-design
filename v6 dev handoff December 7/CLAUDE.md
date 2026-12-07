# Instructions for Claude (and other coding agents)

This repo is the design handoff for the Venzza Campaigns, Projects and Sponsorships flows. It is a **specification**, not production code. Build the real product from it in the team's own stack.

## Read in this order

1. `docs/DECISIONS.md`: every UI and product decision (surfaces, navigation, controls, editors, statuses, flows). Highest authority for behavior.
2. `screens.json`: the index of every screen and state (id, flow, role, state, screenshot, live link, source board).
3. `docs/FLOWS.md`: the main user journeys, step by step, with screen ids.
4. `design-system/README.md`: the Venzza Design System rules. Then `design-system/tokens.json`, `design-system/design-system.json` and `design-system/components/bundle.css`.
5. `design-system/CHANGELOG.md`: what changed recently (2.2 to 2.4.1 matter most for these flows).

## Rules when implementing

- Use Design System tokens and `vz-` classes or their equivalents. Never hard-code colors; never add strokes to containers.
- Follow `docs/DECISIONS.md` over anything inferred from a screenshot or the prototype source.
- Keep layouts still: selection never changes font weight; reserve the scrollbar gutter; controls stay present in every state.
- Lime (`--cta-default`) only for the primary action or current item.
- Respect `prefers-reduced-motion` for every animation.
- Destructive actions confirm in a small alert dialog first.
- When the design is ambiguous, check the screen's screenshot and live prototype link in `screens.json`, then ask the designer (Orion) rather than inventing a pattern.

## About the prototype source (`prototype/`)

- Files are `.dc.html` "design components": HTML templates with `{{holes}}`, `<sc-if>`, `<sc-for>`, `<dc-import>` and a small `DCLogic` class (`renderVals()`), rendered by `prototype/support.js` (the design runtime). `prototype/resources.js` bundles every screen so the prototype also runs from `file://`; regenerate it if you edit a `.dc.html` file (base64 data URLs keyed by `./<name>.dc.html` in `window.__resources`).
- Treat them as a readable reference for structure, copy, states and CSS values. Most screens are thin wrappers that set props on a few large source components:
  - `DL-App.dc.html`: campaign / sponsorship workspace (dashboard, deliverables, tasks, files, negotiations, brief, Find, Compare, Choose a package, negotiation, proof viewer, recap).
  - `PG-Edit.dc.html`, `PE-Groups.dc.html`, `PE-Create.dc.html`: project editor, packages, groups, deliverables library.
  - `PG-ProjectPage.dc.html`: public project page.
  - `PG-Requests.dc.html`: creator sponsor requests and negotiation.
  - `TopNav.dc.html`, `NotifPanel.dc.html`, `PG-Home.dc.html`, `CampaignsList.dc.html`, `ProjectsList.dc.html`, `Onboarding.dc.html`, `ProjectOnboarding.dc.html`, `CG-Edit.dc.html`, `MV-Moods.dc.html`.
- Shared CSS: `prototype/shared/*.css`; the Design System copy used by the prototype: `prototype/ds/venzza/`.
- Sample data (Orion Design, Jules Park, Art After Dark, Sahara Sound Festival, Maya Reyes) is illustrative.
