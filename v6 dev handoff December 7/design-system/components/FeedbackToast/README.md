Transient, self-dismissing confirmation. Click to fire — hover to pause the timer, or dismiss manually.

**Family:** Feedback & status — How the system talks back — from a fleeting toast to a persistent banner. Status colours are deliberately separate from the brand lime, so “this succeeded” never looks like “this is a button”. Everything here is live.

**Classes used:** `.vz-btn`, `.vz-btn--secondary`, `.vztoast`, `.vz-icon`, `.vz-icon--fill`

### Usage
Toasts confirm the result of an action briefly; `.vztoast` + `success | error | warning | info`, stacked in a `.vztoast-region` (`tr` top-right or `bc` bottom-center).

**Markup:** icon in `.ti`, title `.tt`, message `.tm`, optional actions `.ta`, dismiss `.tx`. Keep to one line of title; include an action only when it is undoable/retryable. Never put critical errors only in a toast.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
