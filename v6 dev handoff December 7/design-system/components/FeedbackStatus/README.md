Presence dots, system-health pills and connection states — always paired with a text label.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vzstatus`, `.vzdot`, `.vzhealth`, `.vz-icon`, `.vz-spin`

### Usage
Status dots and health pills show live state; always paired with a text label.

**Markup:** `<span class="vzstatus"><span class="vzdot online"></span>Online</span>` (`online | away | busy | offline`, add `pulse` for live). Health: `<span class="vzhealth ok|deg|down">Label</span>`. Colour is never the only signal — keep the word.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
