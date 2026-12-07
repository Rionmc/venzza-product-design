The background glow for guided onboarding (project and campaign setup).

**Classes used:** `.vzatmo-host`, `.vzatmo`

### Usage
- Put `.vzatmo` (three empty `<i>`) as the first child of a `.vzatmo-host`; it sits behind content with `z-index:-1`.
- **Before a mood is picked** the host uses `--glow-neutral-1…3` (the default).
- **After picking**, from the mood step onwards, set `--atmo-1` to the main mood’s second colour, `--atmo-2` to its first, and `--atmo-3` to the first supporting mood’s first colour (or the main mood’s second if there’s none). Transition the change over about 1.4s.
- Never lime, never on product screens outside onboarding. Animation stops under `prefers-reduced-motion`.
