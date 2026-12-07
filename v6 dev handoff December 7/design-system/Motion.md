# Motion

**Product motion is quiet feedback.** Transitions last .12–.26s and move one surface or border step on hover. Toasts slide in and dialogs scale in slightly. `prefers-reduced-motion` turns all animation off.

**Brand motion is confident and kinetic**, but always purposeful and never busy:

1. **Arrive, don't appear.** Headlines and blocks reveal on scroll with a short, eased rise and fade. One beat, then still.
2. **Geometry with meaning.** When things move, they act out the idea: points connect and the diamond resolves.
3. **Confident, not frantic.** Use fewer, larger moves: 300–700ms with custom easing (`--mk-ease`, `--mk-dur` 420ms, `--mk-dur-slow` 680ms). Hover adds energy, not noise.

**Product details (hover and scroll).** Small rewards for lingering, never needed to understand or use the page:

- **Slow and soft:** 0.9–2s with a gentle ease-out (`cubic-bezier(.22,.61,.36,1)`), so it reads as light, not a reaction. Quick UI feedback stays at .12–.26s.
- **Triggered by the user:** on hover, focus or scroll position. Nothing loops by itself in product screens.
- **One property:** a gradient drifts, a tint blooms or an element fades. No bounce and no layout shift.
- **Off with reduced motion:** `prefers-reduced-motion` shows the end state or nothing.

In use on the project page: highlight cards (the color wash drifts about 9% and brightens on hover), the featured quote (a pale lime glow blooms from where the cursor enters and lazily follows it; quote mark warms toward lime) and the sticky tab bar ("From $8,000 · View packages" fades in only after the hero's Sponsorship card scrolls out of view).

**Reveal on scroll (data):** once per view, when a chart first scrolls into sight. Bars grow from the left over about 1.1s with a short stagger, and their values fade in after. Map dots simply fade in (about 1.4s); no sweeps or wipes, which feel jarring. Then audience pins scale in one by one without overshoot and the event ring pulses once. With reduced motion, everything shows in its end state.

**Library:** scroll reveal (section and card entrances), parallax depth (heroes), draw-on connection (hero moments), magnetic CTA (primary CTAs only), 3D tilt (feature cards), ambient gradient (hero backgrounds), infinite marquee (logo walls) and text-mask reveal (statement headlines). The Brand · Motion card shows them.
