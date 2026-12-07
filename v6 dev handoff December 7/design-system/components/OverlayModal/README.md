A focused task in a centered container. Try it — open, then close with the X, Cancel, Esc, or a click on the scrim.

**Family:** Dialogs & overlays — Everything that floats above the page — from a focus-trapped modal to a hover tooltip. All are keyboard-dismissible, return focus to their trigger, and share the system’s elevation and scrim tokens. Every example here is live.

**Classes used:** `.vz-btn`, `.vz-btn--primary`, `.vz-btn--secondary`, `.vzdlg-backdrop`, `.vzdlg`, `.vzdlg-head`, `.vzdlg-title`, `.vz-btn--ghost`, `.vzdlg-x`, `.vz-icon`, `.vzdlg-body`, `.vzf`, `.vzf-label`, `.vzf-ctrl`, `.vzf-hint`, `.vzdlg-foot`

### Usage
Dialogs interrupt for a decision; `.vzdlg-backdrop.open` (scrim `--bg-overlay` plus a `--blur-overlay` 6px backdrop blur; v2.2) wrapping `.vzdlg` (`--bg-surface-raised`, `--radius-xl`, `--shadow-3`).

Parts: `.vzdlg-head` (optional `.vzdlg-ic danger|warn|info`, `.vzdlg-title`, close `.vzdlg-x` on a ghost button), `.vzdlg-body`, `.vzdlg-foot` (secondary cancel, then the primary or danger action, right-aligned). Sizes `sm` 400px, default 460px, `lg` 680px. Drawer: `.vzdlg-backdrop.right` + `.vzdrawer`; bottom sheet: `.vzdlg-backdrop.bottom` + `.vzsheet`. Trap focus, close on Esc. (The preview positions the backdrop inside the frame.)

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.


**Backdrop (v2.2):** every modal, drawer and full-screen panel uses the same backdrop: `--bg-overlay` dim plus a 6px blur. Only the scrim's opacity animates (about 200ms, ease-out); the blur value stays fixed so it never stutters. With reduced transparency it falls back to the dim alone. Modals also carry a faint 1px edge (8% white) so they read against the dimmed page.
