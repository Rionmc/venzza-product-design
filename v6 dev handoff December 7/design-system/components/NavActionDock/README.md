A sticky bottom bar that summarises a selection and offers the next step.

**Classes used:** `.vzdock`, `.t`

### Usage
- Shows only while something is selected (a package on a project page, an offer in a deal). Clear removes the selection and the dock.
- Left: what’s selected and its key terms. Right: Clear (ghost), one secondary action, the primary action.
- Fixed to the bottom with a blurred `--bg-surface-deep`; leave room for it at the end of the page so it never covers content.
- When the action isn’t available (preview mode), disable it and explain why in a tooltip.
