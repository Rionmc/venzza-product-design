# Templates

**Start every new screen from the closest template.** Each one is a working screen built only from this system's components, so copying its markup gives you the right layout, spacing and behaviour. The live versions are in **Components → Templates**: open one to click through it.

## Product screens

| Template | Use it for | Built from |
|---|---|---|
| **Project detail** | A project's public page in the marketplace, and its sponsor preview. Cover, moods, section tabs, colour-coded packages, gallery, and the action bar after picking a package. | `vzhdr`, `vzsecnav`, `vzpkg--tone`, `vzmgrid`, `vzdock` |
| **Campaign board** | A campaign's page for its owner. Summary tiles, the brief, the pipeline from wishlist to sponsored, and deliverables. | `vztiles`, `tpl-card`, `vzthumb`, `vz-table` |
| **Deal flow** | Choosing and negotiating a package without leaving the campaign. Opens in a full-screen panel. | `vzpanel`, `vzdeal`, `vzpkg--tone` |
| **Edit project** | The project editor: the section rail on the left, one section at a time, saved as you go. | `vzsecrail`, `vzmoodfield`, `vzchoice` |
| **Packages** | The Packages section of the project editor: package cards or Compare, the deliverables library, and the full-screen package editor with a sponsor preview. | `vzpkg--tone`, `vzmx`, `vzseg`, `vzpanel`, `vz-switchrow` |
| **Edit campaign** | The campaign editor, built like the project editor, with match quality instead of strength. | `vzsecrail`, `vzchoice`, `vzmoodfield`, `vzkpi` |
| **Project onboarding** | Guided setup for a new project (Basics, Mood, Audience, Review). The glow follows the moods picked. | `vzatmo`, `vzmood` |
| **Campaign onboarding** | Guided setup for a new campaign (Basics, Mood, Audience, Goals, Review). | `vzatmo`, `vzkpi`, `vzchoice` |

## Lists and shells

| Template | Use it for |
|---|---|
| **Top-nav app shell** | The frame for every new screen: the header across the top and content in a centred container. |
| **App shell** | The sidebar layout, for dense tool areas under the header. |
| **Dashboard** | A projects landing with search, filters and project cards. |
| **Campaigns** | The list of a person's campaigns. |
| **Create project** | The full-screen create form for a project. |
| **New project** | The one-page form for a new project. |
| **New campaign** | The one-page form for a new campaign. |

## Rules

- **Don't restyle a template.** If a screen needs something a template doesn't cover, compose it from components, or propose an addition (see **Extending the system** in the brand book).
- **Keep the behaviour, not just the look.** Autosave in editors, Esc to close panels and viewers, focus returning to where it came from, and the dock appearing only after a selection.
- **Colour follows the colour roles.** Lime for the one primary action, mood colour only in dots and the onboarding glow, package colour only on packages.
