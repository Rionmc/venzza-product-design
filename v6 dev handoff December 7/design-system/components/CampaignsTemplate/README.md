Your campaigns at a glance — role, dates, budget vs spent, and tags. Owner cards carry a delete; participant cards don’t. Built on the campaign-card organism.

**Family:** Templates — Working screens assembled from this kit — not mockups. Every control below is live: open menus, drag rows, pick dates, switch sections. These are the blueprints your developers lift straight into the app.

**Classes used:** `.tpl-head`, `.tpl-htitle`, `.tpl-hactions`, `.vz-btn`, `.vz-btn--primary`, `.vz-icon`, `.tpl-body`, `.vzpc-grid`, `.vzcamp`, `.vzcamp-top`, `.vzrole`, `.vzcamp-date`, `.vzcamp-h`, `.vzcamp-org`, `.vzcamp-desc`, `.vzcamp-tags`, `.vzcamp-tag`, `.vzcamp-fin`…

### Usage
Campaign cards summarize one campaign in the Campaigns grid; `.vzcamp` inside `.vzcamp-grid`.

Parts: `.vzcamp-top` (`.vzrole owner|participant` + `.vzcamp-date`), `.vzcamp-h` (h4 + `.vzcamp-org`), `.vzcamp-desc`, `.vzcamp-tags`, `.vzcamp-fin` (two `.k`/`.v` figures), `.vzcamp-foot` (actions + `.vzcamp-del`). Kanban (`.vzkb`) and accordion (`.vzacc`) organisms live beside it in the CSS.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
