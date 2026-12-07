Twelve moods, each a pair of colours (`--mood-<id>-1`, `--mood-<id>-2`), used only for atmosphere and small dots.

- **Where:** the dot on a mood pill (8px), the picker bubbles, the onboarding background glow, a faint tint on a project page.
- **Never:** text, buttons, control borders or states.
- **Before a mood is picked**, the onboarding glow uses `--glow-neutral-1…3`.
- **Ids:** energetic, euphoric, chill, dreamy, bold, underground, premium, playful, wholesome, artsy, adventurous, nocturnal. A project or campaign stores `mood: { main, supporting[≤3] }`.
