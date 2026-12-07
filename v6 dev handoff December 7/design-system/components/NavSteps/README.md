Break a long task into stages and show progress. Use Back / Next to move the current step.

**Family:** Navigation — How people move through a product — switching views, tracking where they are, and stepping through flows. Everything here is live and keyboard-navigable (arrow keys move between tabs).

**Classes used:** `.vzsteps`, `.vzstep`, `.vz-icon`, `.vz-btn`, `.vz-btn--ghost`, `.vz-btn--primary`

### Usage
Steps show position in a multi-step flow; `.vzsteps` of `.vzstep done | current | upcoming`.

Each step: `.dot` (number, or check icon when done) + `.slabel2`. Keep 3–5 steps with one-word labels. Onboarding uses the compact mono variant (`.ob-stepitem`).

Build with the exact markup and classes shown in the preview; every value comes from tokens in `components/bundle.css`.
