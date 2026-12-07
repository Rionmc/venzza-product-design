# Venzza · UI decisions and product knowledge

Everything we decided while designing the Campaigns, Projects and Sponsorships flows, in one place. Treat this file as the source of truth for behavior and look. Where it disagrees with an older prototype, this file wins. Where it disagrees with the Design System (`design-system/`), flag it: the system should be updated rather than a one-off style added.

Owner: Orion (UX/Product design). Last updated: December 2026. Design System version: 2.4.1.

---

## 1. Product model

**Two roles, one app.**

| Role | Who | Owns | Main nav |
|---|---|---|---|
| Sponsor | A brand or agency (sample: Orion Design) | Campaigns: a brief with goals, audience, budget and dates | Campaigns |
| Creator | Runs events, streams, series (sample: Jules Park, Art After Dark) | Projects: a sponsorship opportunity with packages | Projects |

- **Campaign** (icon `target`): a sponsor's brief. Projects are found, negotiated and booked inside it. Its workspace holds Dashboard, Projects (one per sponsored project), Deliverables, Tasks, Files, Negotiations, Brief & budget.
- **Project** (icon `briefcase`): a creator's opportunity. Has a public page, packages (in groups), a deliverables library, audience and reach data.
- **Package:** what a sponsor buys. Name, description, includes (deliverables with counts and cadence), price, availability, optional pay-over-time.
- **Deliverable:** something the creator owes. Cadence is **per session**, **per month** or **per contract**. Counted deliverables ("10 logo placements", "8 brand mentions") get one proof slot per unit.
- **Negotiation (deal):** a thread between a sponsor and a creator about one package. Offer → counter → accept or decline.
- **Sponsorship:** an accepted deal. The sponsor sees it inside their campaign; the creator sees the same workspace from their side.
- **Where the creator's side lives:** a sponsorship the creator is part of sits under **Campaigns** in the header (it is a campaign they're in). Sponsor requests (incoming offers) sit under **Projects**.

**Project status** (draft logic, confirm with dev; screen P1.0 in the index)

Status answers one question: **what can sponsors see right now?** Everything autosaves. Unpublished edits are a note on a status, never a status of their own.

| Status | Sponsors see it? | Meaning | How it gets here |
|---|---|---|---|
| Draft | No | Still setting up; required sections missing. | New project, or a copy that isn't complete. |
| Ready | No | Complete, private to the team, waiting to publish. Was "Working"; the internal key stays `working`. | Automatically when the required sections are complete. Also when a published project is unpublished. |
| Published | Yes | Live in the marketplace. | Review & publish from Ready. |

Transitions:

```
Draft --(required sections complete, automatic)--> Ready
Ready --(Review & publish)--> Published
Published --(Unpublish)--> Ready          (pending edits carry over)
Ready --(required section removed)--> Draft
```

**Edits pending** (Published only):
- Editing a published project never changes its status. Edits autosave to a pending version; sponsors keep seeing the live version.
- Pending count = number of changed fields or sections since the last publish.
- Review & publish replaces the live version and clears the count. Discard changes (inside Review & publish) drops the pending version and returns to live.
- Pending edits are kept until published or discarded; show "Edited 3 days ago".
- Unpublishing moves the project to Ready; pending edits carry over.

Where status shows:
- **Projects list tabs:** All · Draft · Ready · Published, counted by status. An **Edits pending** tab appears only when at least one project has pending edits; if you're on it when the last one is published or discarded, the tab disappears and the list switches to All.
- **List card:** status pill + amber "3 edits pending" tag. The main button becomes Review & publish; View project moves to the icon button.
- **List row:** "3 edits pending" replaces "In marketplace".
- **Editor rail:** "Published · 3 edits pending" with an amber dot.
- **Editor top bar:** "All changes saved" + Review & publish with the count.
- **Teammates:** the rail shows who else is editing (to confirm with dev).

---

## 2. Principles

- Simple > clever, clear > complex, useful > decorative.
- Minimal labels. Cut any text that repeats what the layout already says.
- Lime marks only the current or primary thing, never decoration. Creator-facing screens use even less lime.
- One way to do each thing: never two buttons that open the same page or preview.
- A view lives on one page only; elsewhere, link to it.
- Keep layouts still: nothing moves when you toggle, filter or select (see §6).

---

## 3. Surfaces and containers

- **No strokes on containers.** Depth comes from tone, not borders. Applies to cards, modals, menus, popovers, the notifications panel.
- Section container: `--bg-surface-deep`. Item inside it: `--bg-surface`. Hover: the fill mixed with 4% white (`--bg-surface-deep-hover`, `--bg-surface-hover`).
- Floating UI (menus, dropdowns, popovers, notifications panel): `--bg-menu` (the surface gray, darker than raised), no stroke, `--shadow-3`; items hover on `--bg-surface-raised`.
- Hairlines only as dividers inside tables and lists.
- Fields sit one step below their container: use `--field-bg`, never hard-code.
- Repeating items (highlights, reach, quotes, contacts, key dates) are individual soft cards, not table rows.
- Radius: cards 16px, board columns 20px, chips and pills fully rounded.
- Icon-only utility buttons in content (copy, remove): icon in soft gray, a soft fill on hover, never a stroke. Dialog close/remove buttons: 32px, no stroke, icon exactly centered.

---

## 4. Spacing and hierarchy

- Tight inside a group, clearly larger between groups.
- Page header: ~40px below the top bar, title and actions on one row, summary stats 24px below. ~48px before the next section.
- Actions next to a paragraph get at least 16px.
- When a screen feels cramped, add space first before shrinking type or removing content.
- Prefer a title with a small info tooltip over a paragraph that teaches once.

---

## 5. Navigation

**Global header** (`.vzhdr`): Venzza mark (Home), Home · Campaigns · Projects · Marketplace, search, notifications bell, account avatar. Sticky at the top (60px).
- The account avatar shows the signed-in person's initials and name for the role on screen (sponsor or creator). The account menu does not include Home.

**Item rail** (campaign workspace and project editor; DS `.vzir`, NavSidebar):
- Two floating cards inset 12px. **Identity card:** flow-color mark (campaign blue, project green), name (two lines max), status dot + dates (creator side: "with {sponsor}"). Campaigns show no meter (budget committed sits at the top of Brief & budget); the project editor keeps its strength meter.
- **Nav card:** Dashboard, Projects (initials + counts), Work (Deliverables, Tasks, Files), one hairline, then Negotiations and Brief. Collapse pinned to the bottom of the nav card.
- **Docked:** sticky just below the sticky global header (`--rail-top`, 60px), under it, never over it. Exactly the visible window height; only the list scrolls if space runs out.
- **Header row:** back arrow + breadcrumb on one line, vertically centered. Back sits centered over the identity card's mark (30px in, 22px collapsed). Breadcrumb: `Campaigns › {section}` (same for the creator's side).
- **Collapsed:** 80px, a centered column of 40px icons; every icon and the mark get a tooltip with their name.
- Page content stays centered on the window, lined up with the global nav. The dashboard hero top-aligns with the identity card.
- Full-screen views (Activity, Notifications) hide the rail but keep the global header, with a small text back link above the title.
- Back always returns to where you came from, falling back to the parent.

**Editor tool bar** (project editor): full width; back 12px from the left with a "Back to …" tooltip, breadcrumb and status after it, actions 24px from the right edge. Faint divider.

---

## 6. Controls and stable layouts

- **Segmented control:** borderless, no background, no icons. Selected = filled chip (`--bg-surface-raised`). Used for view switches such as All · Session · Month · Contract. View switches sit on the right of their section row.
- Only show options that have content. A filter with one option disappears.
- A control changes one thing. Never combine a filter and a layout change.
- **Nothing moves when you toggle.** (1) Selected states never change font weight (weight stays 500; fill and color mark selection). (2) Pages reserve the scrollbar gutter: `html{scrollbar-gutter:stable}`. (3) Counts, icons and buttons stay present in every state. After building any tab/filter/segmented control, click every option and compare positions.
- **Chip field** (DS InputChipField): always-visible field at the end of the chip row, type-ahead, Enter adds, Escape clears, "Add “typed text”" when nothing matches. Never an empty menu. Dashed suggested chips under a faint divider with a source label.
- **Moods** replace tags entirely. Tap to add; ☆ makes one main (moves first, small lime "Main" tag). No automatic main; custom moods can't be main. Mood chips are plain text, no color dots; in previews the main mood gets a sparkle icon and related moods follow in a lighter color.
- Star marks the one featured item in a list (main mood, featured quote, main contact, cover image).

---

## 7. Editors, modals and overlays

- **Editors save as you go.** The only save message sits next to Done: "All changes saved", "Saving…", "Saved just now". Done just closes and stays neutral. A brand-new item keeps an explicit Create button until required fields are filled.
- Large editors are centered, max ~1180px. Dark header with blur, no stroke; ~20px gap before the first content.
- Live previews ("What sponsors see") sit in their own rounded panel that ends under its last action.
- Forms are flat: fields on the modal background, separated by headings and space. Only pick-lists and switch-expanded settings get a soft container. No step numbers in editors.
- Editor headers lead with the item's name; the line under it is context ("Editing package"), never a verb.
- Don't put configuration in an editor that the page already handles.
- **Backdrop:** every modal, drawer and full-screen panel opens over the overlay dim + 6px blur (`--blur-overlay`). Only the scrim's opacity fades (~200ms); the blur never animates.
- **Destructive actions confirm first** in a small alert dialog (`.vzdlg sm`, danger icon): "Delete {name}?", what happens and that it can't be undone, Cancel + red Delete. Escape or the backdrop cancels; focus starts on Cancel.
- Inline edit (DS InputInlineEdit): one card at a time. New: Add (disabled until valid) + Cancel. Existing: Save + Cancel, with Remove pushed right in error text. Never make Remove the only way out.
- **New item forms come into view:** adding a new item at the top of a long scrolled list scrolls back to the form and focuses its first field.
- When an editor opens on top of another, it shows a back arrow and "Back", not "Cancel".
- Drag to reorder: live FLIP animation (~220ms) with hysteresis.
- Media: hover-only icon actions (set as cover, remove, reposition) with tooltips; captions edit in place; never autofocus a field after upload.
- Scrollbars in editors: thin (~6px), rounded, no arrows.

---

## 8. Status and data display

- **Status pills:** dot + label. To do (gray), In progress (blue), For approval (amber), Done (lime). Delivery status never restyles navigation.
- **Session / month picker** (DS `.vzcad`): small chips (1–6 or Sep–Feb), once above the list. Past: filled gray. Current: lime number, dimmed lime stroke. Upcoming: dashed stroke. Selected: 1.5px white stroke. Row label: Now, Past or Upcoming.
- **Data colors:** breakdowns use `--data-*` in order: blue, sand, sage, lavender, rose, gray. Gender fixed: Female rose, Male blue, Non-binary lavender. Map: data-blue for audience places, lime only for the event.
- **Project mark:** cover image square-cropped and dimmed; no cover → one of 8 gradients picked from the project ID. Initials only where the name isn't beside it.
- **Strength ring:** thin; white while in progress, success green at 100%; fills on entering the editor.

---

## 9. Screen-by-screen decisions

### Home
- First time: start a campaign or a project. Active: all caught up. Needs you: negotiations waiting.
- Notifications page (H2.1): full screen, global header kept, text back link above the title.

### Campaign workspace (sponsor)
- Dashboard: hero top-aligned with the identity card; up-next tasks; items for approval.
- **Deliverables:** one project at a time (rail picks it). Top control All · Session · Month · Contract, one centered column at the same width on every view. All groups by Per session, Per month, Per contract. Card meta: "Session 3 · 2 of 6 delivered · Due Fri, Nov 27". Tasks don't need session/month filters.
- **Counted deliverables:** one proof slot per unit (photo per logo placement, clip per brand mention). Viewer opens on click. Sponsor is read-only and can "Ask for a new photo". Creator adds, replaces or removes proof and edits labels inline.
- **Brief & budget:** budget committed card at the top (sponsor only).
- **Activity:** full screen, keeps the global header, rail hidden.

### Deals: find, compare, choose, negotiate (sponsor)
- **Find projects:** near-full-screen modal. Header "Find projects for {campaign}" + "Ranked by fit with your brief"; Browse the full marketplace and close at right; search, Within budget, Sort; mood chips (plain text); 4-column cards + Wishlist sidebar; lime Done.
- **Find card:** cover with a neutral "Fit 92" pill, title, tagline, place · format, moods, "Matches your campaign: …", "From $X", creator row, full-width wishlist button. Body opens the project overview.
- **Wishlist button:** Add to wishlist (white on hover) → In wishlist (soft green) → Remove on hover (soft red). After adding it holds on "In wishlist" until the pointer leaves. The overview reflects real state: On your wishlist, In negotiation (· your turn), Sponsored in this campaign.
- **Compare wishlist:** opens with 2+ projects. One column per project, sticky header and row labels, row and column hover, green "Best" pill per row. Window sizes to the number of projects.
- **Choose a package:** production package cards (dot + name, description, includes, price block, availability pill); selected = lime ring + radio. Request terms beside: payment option, optional different price, message, budget effect, lime Send request. Monthly prices show "Billed monthly" (no installments). Sending opens the negotiation in its waiting state.
- **Negotiation:** conversation left (yours right, theirs left, anchored to the composer), offer panel right: status pill, current price, price-gap line (you, them, listed; labels lift above the line when close), includes with Updated / Requested tags, budget if accepted (hidden once accepted). Accept is the only lime action; Counter and Decline open inline in the panel (Decline in error text, faint red hover). Accept confirms in place, then Done.
- Entries carry small line icons by type (offer, counter amber, accepted green, message). Quick-reply pills fill the composer for editing. No emoji picker or reactions (a reaction on an offer reads as agreement).
- Avatars in threads: sponsor campaign blue, creator project green.
- **Project preview from a campaign (recap):** no strokes; stat numbers 26px; each key date its own card; age bars grow in on the Audience tab; mood chips with sparkle, no dots; Overview's featured press quote matches the project page (centered serif, no container); At a glance centered against the Overview column.

### Projects (creator)
- **Project page (sponsor-facing):** owner view shows a quiet "Performance" row, then "Your public page, as sponsors see it". Overview: description, highlight cards. Featured press quote: centered, large serif, no container, subtle lime glow following the cursor. Compare all packages and per-group compare; "Add to request"; sticky tab bar price button appears after the hero card scrolls away.
- **Editor:** item rail with strength ring; Overview hero with one next step; grouped checklist.
- **Packages:** groups with an image or text cover (no templates); headers keep subtle gradients; prices understated. Matrix view to set includes per session/month/contract, with full screen. Deleting a package asks first.
- **Deliverables library:** side sheet or full page; New deliverable scrolls back to the form.

### Sponsorships (creator)
- **Sponsor requests** (under Projects): tabs Your turn / Waiting on them / Accepted. Same negotiation thread as the sponsor; panel shows availability ("1 of 2 left") instead of budget; tags read "They asked" / "Your change". Accepting opens the shared sponsorship.
- **Sponsorship workspace:** the same workspace as the sponsor's campaign, under Campaigns in the header. Identity card: project green mark, "with {sponsor}". Breadcrumb `Campaigns › {section}`. Brief & contract instead of Brief & budget. Creators never see the sponsor's budget.

---

## 10. Motion

- Quick UI feedback: .12–.26s. Product details (lingering rewards): slow 0.9–2s, soft ease-out `cubic-bezier(.22,.61,.36,1)`, one property each. No bounce, no overshoot.
- Reveal on scroll, once per view: chart bars grow from the left with a short stagger, values fade in after; map dots fade in (no sweeps), pins scale in, event ring pulses once.
- Open and expand with a short fade or slight scale, never a fly-in.
- Everything is off with `prefers-reduced-motion`.

---

## 11. Copy

- Sentence case, verbs on buttons, short labels. Direct and calm, like a producer talking.
- No orphans: paragraphs `text-wrap: pretty`, headings `text-wrap: balance`.
- No emoji.

---

## 12. Open questions for dev

- Project status logic (§1): confirm Draft → Ready automation and the pending-edits model.
- A creator "Campaigns" list (sponsorships they're in) doesn't exist yet; the creator's back link currently goes to Sponsor requests › Accepted.
- Sample data in the prototype is illustrative; numbers and names are not real.
