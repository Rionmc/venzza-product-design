# Changelog

## 2.4.1 · December 2026 · Project preview

- **Soft containers in the preview:** the project preview opened from a campaign drops its strokes (quote, stats, boxes, payments, contacts). Stat numbers go to 26px, and each key date is its own card.
- **Featured press quote:** the Overview quote matches the project page: no container, centered, a large serif quote mark, serif text and a centered tertiary source. The mark warms toward lime on hover.
- **At a glance** is centered vertically against the Overview column instead of top-aligned with the title.
- **Mood chips** show the primary mood plus related moods with a sparkle icon, no color dots.
- **Age bars** grow in when the Audience tab opens (same motion as Reveal on scroll; off with reduced motion).
- **Dashboard hero** top-aligns with the rail's identity card.
- **Rail docks below the header:** like the project editor, the item rail sticks just under the sticky global header (`--rail-top`, 60px) and sits beneath it, never over it. Its height fills the rest of the window.
- **Status dot** in the identity card never shrinks (`flex:none`), so long lines like "with Orion design" keep a round dot.
- **Account avatar follows the role:** the header shows the signed-in person's initials and name: the sponsor (Orion Design, OD) or the creator (Jules Park, JP; Maya Reyes, MR on her board), whichever role the screen is for.
- **Creator's side of a campaign lives under Campaigns:** a sponsorship the creator is part of highlights Campaigns in the header and its breadcrumb reads Campaigns › section, same as the sponsor's. (Sponsor requests stay under Projects.)
- **Destructive actions confirm first:** deleting a package opens a small `.vzdlg` alert dialog (danger icon, "Delete {name}?", what happens and that it can't be undone, Cancel and a red Delete). Escape or the backdrop cancels; focus starts on Cancel.
- **New item forms come into view:** adding a new item at the top of a long scrolled list (like New deliverable in the library) scrolls the list back to the form and focuses its first field.

## 2.4.0 · December 2026 · Item rail

- **Item rail** (`.vzir`, NavSidebar card): campaign screens now match the project editor. Two floating cards inset 12px: an identity card (flow-color mark, name, status and dates; the project editor adds its strength meter) and a nav card. Budget committed moves to the top of Brief & budget, so the rail stays calm. Docked to the window, so it's never longer than the screen; only the list scrolls if space runs out. Collapse is pinned to the bottom of the nav card. One hairline above Negotiations.
- **Header row:** back arrow and breadcrumb on one line, vertically centered, the back button centered over the identity card's mark (30px in, 22px when collapsed); the title moves into the identity card.
- **Both sides of a deal:** the negotiation thread works the same for creators. Their panel shows availability ("1 of 2 left") instead of budget, change tags read "They asked" or "Your change", and accepting opens the shared sponsorship. The creator's identity card uses the project green mark and "with {sponsor}".
- **Price-gap labels:** when two points sit close, the later label moves above the line so values never overlap.
- **Collapsed:** an 80px centered column of 40px icons with tooltips, including the mark (shows the item's name).
- **Full-screen views keep the global header:** Activity, like Notifications, shows the Venzza header and nav with a text back link above the title.
- **Dialog icon buttons:** close and remove buttons in dialogs drop their stroke, sit on a soft fill and keep the icon exactly centered.

## 2.3.4 · December 2026 · Reveal on scroll

- **Data reveal** (Motion · Product details): chart bars grow in with a short stagger and map dots fade in the first time they scroll into view; pins scale in without overshoot and the event ring pulses once. Off with reduced motion.

## 2.3.3 · December 2026 · Stable layouts

- **Selection keeps its width:** tabs, segmented controls, filter chips and the header's current link no longer turn bold when selected. Fill and color mark the selection; weight stays 500, so neighbours never shift.
- **Scrollbar gutter:** `html{scrollbar-gutter:stable}` in the bundle, so filtering to a short list never moves content sideways.
- **Notifications panel** joins the `--bg-menu` surface.

## 2.3.2 · December 2026 · Menus, deals and comparing

- **Menu surface** (`--bg-menu`): menus, dropdowns and popovers sit on the surface gray instead of the raised gray, so they read as dark panels on the canvas. No stroke, `--shadow-3`; items hover on `--bg-surface-raised`. Applied to `.vzpop-panel`, `.vzsave-pop`, `.vzchipfield-menu`.
- **Negotiation thread** (pattern for DataDealThread): conversation on the left (your messages right, theirs left, newest just above the composer), the offer on the right. Entries carry a small line icon by type: offer, counter-offer (amber), accepted (green), message. Quick-reply pills above the composer fill it for editing; no emoji picker or reactions, so nothing reads as agreement. A price-gap line shows your offer, theirs and the listed price. Accept is the only lime action; Counter and Decline sit in soft boxes, Decline in error text with a faint red hover. Accepting shows a confirmation in place before closing.
- **Choosing a package**: package cards follow the production structure (dot and name, description, includes, price block with installments or a monthly price, an at-once option, availability pill). Soft containers; the selected card gets a lime ring and radio. Request terms sit beside them with an optional different-price offer and the budget effect.
- **Compare wishlist** (pattern for DataMatrix): one column per project, sticky header and row labels, row and column hover, a green "Best" pill on the best value in each row. The window sizes to the number of projects instead of leaving empty space.
- **Wishlist button states**: Add to wishlist (turns white on hover) → In wishlist (soft green) → Remove on hover (soft red). Right after adding, the button holds on In wishlist until the pointer leaves.
- **Mood filters**: plain text chips from the mood list, no color dots.
- **Stable layouts**: pages that filter long lists reserve the scrollbar gutter so nothing shifts when results get short.

## 2.3.1 · December 2026 · Layout and motion rules

- **Tool bars span the full width** (README · Tool bars and content width): back at the far left, breadcrumb and status after it, actions at the right edge; content stays centered below.
- **Product details** (Motion): slow, soft, user-triggered hover and scroll touches, 0.9–2s with ease-out, one property each, off with reduced motion. In use: highlight cards' drifting color wash, the featured quote's lime glow, and the tab bar's price button that appears after the hero card scrolls away.

## 2.3.0 · December 2026 · Editing in place

- **Inline edit** (`.vzedit-acts`, card InputInlineEdit): list cards edit in place with one action row. New item: Add (off until required fields are filled) + Cancel, which discards. Existing item: Save + Cancel, which reverts, with Remove pushed right in error text. Cancel is the exit; Remove is only the delete.
- **Chip field** (`.vzchipfield`, `.vzchipfield-menu`, `.vzchip-sug`, card InputChipField): an always-visible rounded field at the end of a chip row, with type-ahead suggestions (first one highlighted, Enter adds, arrows move, Escape clears) and verified places only: a "Did you mean…?" option for near misses, a muted note when nothing matches, and a paste-a-list panel that sorts entries into found, close match and not found. Dashed suggested chips sit below with a short source label and fill the empty state.
- **Data palette** (`--data-blue`, `--data-sand`, `--data-sage`, `--data-lavender`, `--data-rose`, `--data-gray`, card DataPalette): soft, equal-weight tones for breakdowns, so lime stays the loudest color. Gender is fixed: Female rose, Male blue, Non-binary lavender.

## 2.2.1 · December 2026 · Softer fields

- **Field color (dark):** `--field-bg` moves from neutral-950 to neutral-925, so forms feel lighter and less black.
- **One step below the container:** inside a deep surface (`.vzbox`, `.vz-card`, dialogs, sheets, panels, `.vz-surface-deep`) fields drop to neutral-950, so a field never matches its background. Light theme is unchanged.
- Inputs keep their border for affordance.

## 2.2.0 · December 2026 · Soft surfaces

Brings the styling settled on the Deliverables page into the system, so the campaign and project pages and both guided setups share it.

- **Soft containers:** containers no longer take a stroke. Sections sit on `--bg-surface-deep`, items inside on `--bg-surface`. New `.vzbox`, `.vzbox-item`, `.vzbox-list`. `.vz-card` loses its border and shadow.
- **Hover tokens:** `bg-surface-deep-hover` (#242629) and `bg-surface-hover` (#2D3033), each the fill with 4% white; light values included.
- **Segmented control** (`.vzseg`, card NavSegmented): borderless, no icons; the selected option is a filled chip. Used for All · Session · Month · Contract. Show only options that have content.
- **Delivery status pill** (`.vzst`, card FeedbackDeliveryStatus): To do, In progress (`.prog`), For approval (`.review`), Done (`.done`); `.sm` for compact cards.
- **Session and month picker** (`.vzcad`, card NavCadencePicker): past filled gray, current lime with a dimmed lime stroke, upcoming dashed, selected white stroke, `.inm` dot for sessions in the picked month. Delivery status never changes its styling.
- **No strokes on any container:** cards, preview panels, lists, tables, tiles, accordions, alerts, kanban columns, menus, popovers, dialogs, sheets and toasts drop their borders. Floating ones keep `--shadow-3` for lift. Inputs, buttons, chips and checkboxes keep their borders for affordance and 3:1 contrast. The older inset segmented control (`.vzseg` with `aria-selected`) follows the borderless pattern.
- **Header:** Home is back as the first nav link (Home, Campaigns, Projects, Marketplace) and takes the underline when current. The V mark still links Home.
- **Modal backdrop:** every modal, drawer and full-screen panel dims the page and blurs it 6px (new token `blur-overlay`). Only the scrim's opacity animates (about 200ms); the blur is static. Reduced transparency falls back to dim only. Modals get a faint 1px edge at 8% white.
- **Side rail:** `.vznav` is 264px (76px collapsed), with no right border and a soft `--bg-surface` active fill instead of lime.

## 2.1.0 · October 2026 · Product patterns (in progress)

Brings the patterns built in the Venzza Product Design file back into the system. Released in stages; this entry grows with each.

### Accessibility, tokens and light theme
- **Light theme upkeep:** the guided-setup step label (`.ob-eyebrow`) uses `--lime-800` in light (7.4:1 on white; bright lime was 1.2:1); dark keeps `--cta-default`. The raised header’s notification dot ring and open-search backdrop use `--bg-surface` instead of `--neutral-900`, so they follow the theme. Dark unchanged.
- **Tokens and Accessibility cards** for Data display, Dialogs & overlays, Feedback & status, Navigation and Forms & inputs now cover the v2.1 tokens and components.
- **Light theme:** every v2.1 card checked for text contrast. The mood picker now follows the theme outside the immersive stage (`.vzmood.is-immersive` keeps white labels on the dark stage). 
- **Light tertiary text fixed:** new primitive `--neutral-650` (#666C72); light `--text-tertiary` now points to it (was `--neutral-600`). Tertiary text passes 4.5:1 on canvas (5.31), surface (4.95) and deep surface (4.57); dark theme unchanged. The targeted helper-text override above is removed, since it’s no longer needed.

### Packages template and project categories
- **Packages** template: package cards with Cards / Compare, the deliverables library, and the full-screen package editor with a live sponsor preview. Replaces the package editor that was the old Edit project template.
- **Project categories decided:** Music, Live events, Art & culture, Film & series, Sports, Food & drink, Technology, Gaming, Fashion & beauty, Travel & outdoors. Content lists shows how the old lists map onto it.

### Content lists and Templates
- **Content lists** section: interests, age bands, campaign tags, KPIs and moods, the one source every screen uses. Project categories are listed as an open question with a proposed single list.
- **Templates** section: every template, when to use it and what it’s built from.

### Marketplace
- **Match badge** (`.vzfit`, card DataMatchBadge): fit score against a selected campaign; `.on-media` for images; lime-800 text in light for contrast.
- **Marketplace cards** (`.vzmkt-*`, card DataMarketplaceCards): the featured project and the “Selected for you” grid, with why each was selected, price, package dots and save.
- **Campaign match** (`.vzmkt-tools`, `.vzmkt-camp`, card NavCampaignMatch): search plus “Match to” a campaign.
- **Save to wishlist** (`.vzsave-*`, card OverlaySaveWishlist): suggested campaign with one-click add, and a menu of all campaigns.
- Taken from the product file’s marketplace; raw colours replaced with tokens.

### Stage 4 · Templates
- **Replaced** with the current product screens: **Project detail** (cover, moods, section tabs, colour-coded packages, gallery, action dock), **Campaign board** (summary tiles, brief, pipeline, deliverables) and **Edit project** (section rail, autosave, Mood section).
- **Added:** **Project onboarding** (mood step with the glow following the picks), **Campaign onboarding** (Goals step with the KPI selector), **Edit campaign** (rail with match quality, Tags & mood) and **Deal flow** (negotiation in a full-screen panel over the campaign).
- All seven use the top header and only system classes; packages, rail, pills and the mood picker are live.

### Cover
- Replaced the generated cover with the brand banner: the lime-mark horizontal lockup on the left, the V mark in slate over its construction graphic on the right (from the supplied logoheader_graphic.svg). Drawn from the logo paths and tokens (`--neutral-950`, `--neutral-925`, `--neutral-800`, `--neutral-600`, `--lime-400`, `--white`), so it stays sharp at any size.

### Stage 3 · New components (part 2)
- **KPI selector** (`.vzkpi`, card InputKpiSelector): primary KPI, secondary KPIs, custom metric and optional targets, on the shared list of 10.
- **Action dock** (`.vzdock`, card NavActionDock): sticky bottom bar for a selection and its next step.
- **Section tabs** (`.vzsecnav`, card NavSectionTabs): in-page tabs that follow scroll, with a changed dot for review.
- **Preview bar** (`.vzpreview-bar`, card NavPreviewBar): top bar for preview and review modes.
- **Search results** (`.vzsp`, `.vzs-*`, card NavSearchResults): grouped results page and the shared result row of the header popover.
- **Notifications** (`.vznt-*`, card FeedbackNotifications): panel and list, grouped by day, with event badges and one direct action.
- **Summary tiles** (`.vztiles`, card DataSummaryTiles): budget, projects, match quality and deliverables at the top of a campaign.
- **Deal thread** (`.vzdeal`, card DataDealThread): offers, whose turn it is, Accept / Counter / Decline.
- **Onboarding atmosphere** (`.vzatmo`, card BrandOnboardingAtmosphere): neutral glow that takes on the mood’s colours once picked.
- **Cover reposition** (`.vzcover`, card InputCoverReposition): drag or arrow keys, crop previews, low-resolution warning.
- **Gallery tiles** (`.vzmgrid`, card DataGalleryTiles): public gallery grid whose tiles open the media viewer.

### Stage 3 · New components (part 1)
- **Full-screen panel** (`.vzpanel`, card OverlayFullscreenPanel): header, tools row, body with optional side column, footer. For Find projects, the package editor, deals and the mood picker.
- **Media viewer** (`.vzviewer`, cards OverlayMediaViewer and OverlayMediaViewerReview): one viewer, two modes. Browse for galleries (no actions) and review for deliverables (decision panel). Arrows, keys, swipe, thumbnails, video, missing file.
- **Section rail** (`.vzsecrail`, card NavSectionRail): editor sections with complete, needs attention, not started and changed states; strength at the top; compact mode.
- **Mood picker** (`.vzmood`, card InputMoodPicker): bubbles on a hexagonal grid, flat until hovered or picked, one main and up to three supporting, summary line, reduced-motion support.
- **Mood field** (`.vzmoodfield`, card InputMoodField): mood pills built on choice pills, with a link to the visual picker.

### Stage 2 · Variants of existing components
- **Choice pills** (`.vzchoice`, new card InputChoicePills): selectable pills for interests, ages, tags, KPIs and moods. Selected inverts to `--text-primary` (never lime), a limit state (`aria-disabled`) with a hint, a count, and an optional mood dot.
- **Switch row** (`.vz-switchrow`, card InputSwitchRow): title, description and switch on the right.
- **Segmented control:** icons before labels and toggle-button use (`aria-pressed`), card InputSegmentedIcons.
- **Compact toast** (`.vztoast-pill` + `.vztoast-act`, card FeedbackToastCompact): one-line confirmation with an inline action.
- **Strength ring** (`.vzstrength-ring`, card FeedbackStrengthRing): Project strength / Match quality; neutral in progress, green at 100%.
- **Package colour and selection** (`.vzpkg--tone`, `.is-selected`, `.on-request`, `.vzmx-pk`; card DataPackageColor).
- **Media thumbnail** for table rows (`.vzthumb`, `.vzthumbcell`; card DataTableMedia): image count, play mark, type-icon fallback.
- **Buttons:** edit actions are documented as `--secondary`.
- **Unchanged by design:** status chips keep their style; the product file's warning chip maps to `.vz-badge--warning`. Gallery tiles that open the viewer move to stage 3 with the media viewer.

### Stage 1 · Foundations
- **Added 39 tokens** (`tokens.json` and the CSS token layer in `components/bundle.css`, same in both themes):
  - Mood pairs: `--mood-<id>-1` and `--mood-<id>-2` for energetic, euphoric, chill, dreamy, bold, underground, premium, playful, wholesome, artsy, adventurous, nocturnal.
  - Package colours: `--pkg-sand`, `-sky`, `-violet`, `-rose`, `-teal`, `-slate`.
  - Onboarding glow before a mood is picked: `--glow-neutral-1…3`.
  - Immersive surfaces: `--bg-immersive`, `--media-scrim`, `--media-play`, `--immersive-control`, `--immersive-control-hover`.
  - `--ring-selected` (shadow) for a selected or actively edited item.
- **New Foundations cards:** Colour roles, Mood colours, Package colours, Immersive surfaces.
- **Brand book:** colour rules for mood, package and immersive colour.
- **Not new tokens, by design:** the product file's stray corner radii (2–10px) map onto `--radius-xs…lg`, and its one-off modal shadow maps to `--shadow-3`. That clean-up happens when the product file is re-synced.

## 2.0.0 · October 2026 · New logo

**Breaking for anything that embeds the old mark.** The v1 circle badge is retired.

### Added
- **Logos** asset group (v2.0): the V mark and lockups in 18 files: `venzza-mark-*`, `venzza-horizontal-*`, `venzza-stacked-*` in black, white, lime, lime-mark, slate(-mark) and gradient, plus `venzza-app-icon.svg`.
  - Derived from the supplied files (recolor only, same geometry): `venzza-horizontal-lime`, the three `-gradient` files, `venzza-app-icon`.
- Tokens: `logo-lime`, `logo-slate`, `logo-gradient-start/-mid/-end`, `logo-header`, `logo-header-hover`, `logo-header-active`.
- CSS: `.vzhdr-mark`, the brand's hover and `aria-current` states, `.vzhdr[data-mark="gradient"]`, status pills `.vz-new` and `.vz-archived`, `.logo-tile.lime`.

### Changed
- **NavTopHeader:** the V mark is the Home link at 28px (was the 30px circle symbol plus a separate house icon). Neutral-400 at rest, white on hover, lime on Home. Previews updated in NavTopHeader, NavTopHeaderMenu and TopNavShellTemplate.
- **Logo** section and **FoundationLogo** card rewritten for the new mark: forms, colorways, construction, clear space, minimum sizes, header states, downloads.
- Brand previews (BrandOverview, BrandColor, BrandLayout) and the AppShellTemplate sidebar now use the new mark and lockup.
- NavIconRail: the rail brand is the V mark (was the circle symbol).
- Brand.md and README wording: "V-in-circle" becomes "V mark".

### Fixed
- The eight new logo tokens are now also defined in the CSS token layer (`components/bundle.css`, light and dark), so the header mark colors work outside this page.

### Archived
- The v1 **Logos** group is now **Logos-Archived-v1**. Files and URLs are unchanged, so existing links keep working.

### Migration
1. Replace circle-symbol SVGs with `venzza-mark-*.svg`, and v1 lockups with `venzza-horizontal-*` / `venzza-stacked-*`.
2. In the header, remove `.vzhdr-link.icon` (house) and put the inline `svg.vzhdr-mark` inside `.vzhdr-brand`; add `aria-current="page"` to the brand on Home.
3. Favicons: use `venzza-mark-black.svg` / `-white.svg` (the v1 `glyph-v` files are archived).
