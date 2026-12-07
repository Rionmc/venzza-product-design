Avatars by size, with presence dots, and stacked into groups with a +N overflow.

**Family:** Data display — Surfaces for showing content and records — cards, metrics, tables, lists, and people. The table below is live: click a column header to sort, and the checkboxes to select.

**Classes used:** `.vzav`, `.vzavgroup`

### Usage
Avatars show a person by initials; `.vzav` + size `xs | sm | md | lg | xl` + optional colour `b | c | d` (default lime).

Presence: `<span class="pres online|away|busy"></span>` inside. Groups: `.vzavgroup` with a trailing `.more` count. Two initials, uppercase.

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
