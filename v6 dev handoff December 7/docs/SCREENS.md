# Screen index

Live prototype: https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Start  
Design canvas: https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt

Every screen and state, grouped by flow. Kind: screen (main view), state (empty, first time, error, waiting, alternate state), note (spec board).


## Home

### Home

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| H1.1 | Home | first time · start a campaign or a project | both | state | [image](../screenshots/PN-Home-Empty.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Home-Empty) |
| H1.2 | Home | one campaign and one project · all caught up | both | screen | [image](../screenshots/PN-Home-Active.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Home-Active) |
| H1.3 | Home | negotiations need you | both | screen | [image](../screenshots/PN-Home.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Home) |

### Notifications

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| H2.1 | Notifications | all (View all notifications) | both | screen | [image](../screenshots/NotificationsPage.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-NotificationsPage) |

## Campaigns · sponsor

### Campaigns list

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C1.1 | Campaigns list | — | sponsor | screen | [image](../screenshots/CP-Campaigns.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CP-Campaigns) |
| C1.2 | First campaign | empty state | sponsor | state | [image](../screenshots/CP-Campaigns-Empty.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CP-Campaigns-Empty) |

### Workspace and deals

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C2.1 | Dashboard | campaign-wide | sponsor | screen | [image](../screenshots/CG-Campaign.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Campaign) |
| C2.1c | Dashboard | rail collapsed | sponsor | state | [image](../screenshots/CG-Campaign-Collapsed.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Campaign-Collapsed) |
| C2.2 | Brief & budget | — | sponsor | screen | [image](../screenshots/CG-Brief.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Brief) |
| C2.3 | Negotiations | — | sponsor | screen | [image](../screenshots/CG-Deals.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deals) |
| C2.4 | Files | — | sponsor | screen | [image](../screenshots/CG-Files.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Files) |
| C2.5 | Find projects | — | sponsor | screen | [image](../screenshots/CG-Find.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Find) |
| C2.6 | Negotiation | their counter, your turn | sponsor | screen | [image](../screenshots/CG-Negotiate.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Negotiate) |
| C2.7 | Negotiation | waiting on the creator | sponsor | state | [image](../screenshots/CG-Negotiate-Wait.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Negotiate-Wait) |
| C2.8 | Compare wishlist | best value per row | sponsor | screen | [image](../screenshots/CG-Compare-Wish.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Compare-Wish) |
| C2.9 | Choose a package | from the wishlist | sponsor | screen | [image](../screenshots/CG-Pick.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Pick) |
| C2.10 | Choose a package | Silver selected | sponsor | state | [image](../screenshots/CG-Pick-Sel.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Pick-Sel) |

### Deliverables

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C3.1 | All | grouped by Per session, Per month, Per contract | sponsor | screen | [image](../screenshots/CG-Deliv.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv) |
| C3.2 | Session | picker once at the top | sponsor | screen | [image](../screenshots/CG-Deliv-Session.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Session) |
| C3.3 | Month | — | sponsor | screen | [image](../screenshots/CG-Deliv-Month.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Month) |
| C3.4 | Contract | no picker | sponsor | screen | [image](../screenshots/CG-Deliv-Contract.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Contract) |
| C3.5 | A deliverable open | units and tasks | sponsor | screen | [image](../screenshots/CG-Deliv-Open.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Open) |
| C3.7 | Notes | deliverable specs (“What’s agreed”) | sponsor | note | [image](../screenshots/CG-Deliv-Specs.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Specs) |
| C3.8 | Counted deliverable | a proof slot per placement | sponsor | screen | [image](../screenshots/CG-Deliv-Proof.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Proof) |
| C3.9 | Counted deliverable | a clip per brand mention | sponsor | screen | [image](../screenshots/CG-Deliv-Proof-Audio.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Proof-Audio) |

### Tasks

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C4.1 | Tasks | — | sponsor | screen | [image](../screenshots/CG-Tasks.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Tasks) |
| C4.2 | Task open | modal | sponsor | screen | [image](../screenshots/CG-Task-Modal.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Task-Modal) |

### New campaign

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C5.1 | New campaign | one page | sponsor | screen | [image](../screenshots/CR-NewCampaign.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewCampaign) |
| C5.2 | Filled, more details open | — | sponsor | screen | [image](../screenshots/CR-NewCampaign-More.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewCampaign-More) |
| C5.3 | Missing name and dates | — | sponsor | state | [image](../screenshots/CR-NewCampaign-Error.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewCampaign-Error) |
| C5.4 | Reading a brief | — | sponsor | screen | [image](../screenshots/CR-NewCampaign-Import.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewCampaign-Import) |

### Guided setup

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C6.1 | First time | how a campaign works | sponsor | state | [image](../screenshots/OB-Campaign-FirstTime.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Campaign-FirstTime) |
| C6.2 | Returning | starts at Basics | sponsor | state | [image](../screenshots/OB-Campaign-Returning.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Campaign-Returning) |
| C6.3 | Basics | filled | sponsor | screen | [image](../screenshots/Onboarding-BasicsFilled.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-BasicsFilled) |
| C6.4 | Mood | star the main one | sponsor | screen | [image](../screenshots/OB-Campaign-Mood.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Campaign-Mood) |
| C6.5 | Mood picked | — | sponsor | screen | [image](../screenshots/OB-Campaign-MoodPicked.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Campaign-MoodPicked) |
| C6.6 | Audience | — | sponsor | screen | [image](../screenshots/Onboarding-Audience.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-Audience) |
| C6.7 | Audience | weighting | sponsor | screen | [image](../screenshots/Onboarding-AudienceAdvanced.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-AudienceAdvanced) |
| C6.8 | Reach & budget | — | sponsor | screen | [image](../screenshots/Onboarding-Reach.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-Reach) |
| C6.9 | Goals | — | sponsor | screen | [image](../screenshots/Onboarding-Goals.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-Goals) |
| C6.10 | Ready | — | sponsor | screen | [image](../screenshots/Onboarding-Ready.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-Ready) |
| C6.11 | Ready | steps skipped | sponsor | state | [image](../screenshots/Onboarding-ReadyMinimal.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-ReadyMinimal) |
| C6.12 | Leave with unsaved progress | — | sponsor | state | [image](../screenshots/Onboarding-ExitConfirm.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Onboarding-ExitConfirm) |
| C6.13 | Created | new campaign, find projects next | sponsor | state | [image](../screenshots/CG-Campaign-New.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Campaign-New) |

### Edit campaign

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| C7.1 | Overview | match quality | sponsor | screen | [image](../screenshots/CG-Edit-Overview.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Overview) |
| C7.2 | Basics | — | sponsor | screen | [image](../screenshots/CG-Edit-Basics.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Basics) |
| C7.3 | Mood | — | sponsor | screen | [image](../screenshots/CG-Edit-Tags.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Tags) |
| C7.4 | Budget | — | sponsor | screen | [image](../screenshots/CG-Edit-Budget.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Budget) |
| C7.5 | Audience | — | sponsor | screen | [image](../screenshots/CG-Edit-Audience.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Audience) |
| C7.6 | Media | — | sponsor | screen | [image](../screenshots/CG-Edit-Media.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Media) |
| C7.7 | Success metrics | — | sponsor | screen | [image](../screenshots/CG-Edit-Metrics.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Metrics) |
| C7.8 | Strategy & messaging | — | sponsor | screen | [image](../screenshots/CG-Edit-Strategy.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Strategy) |
| C7.9 | Documents | — | sponsor | screen | [image](../screenshots/CG-Edit-Documents.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Edit-Documents) |

## Projects · creator

### Projects and project page

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| P1.1 | Projects list | — | creator | screen | [image](../screenshots/PN-Projects.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Projects) |
| P1.0 | Project status logic (for dev review) | — | creator | note | [image](../screenshots/PN-Status-Logic.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Status-Logic) |
| P1.2 | Your project page | Edit links per section | creator | screen | [image](../screenshots/PN-Project-Owner.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Project-Owner) |
| P1.3 | View as sponsor | — | sponsor | screen | [image](../screenshots/PN-Project-AsSponsor.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Project-AsSponsor) |
| P1.4 | Compare all packages | each group also has its own compare | creator | screen | [image](../screenshots/PN-Project-Compare.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Project-Compare) |

### Project editor sections

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| P2.1 | Overview | — | creator | screen | [image](../screenshots/PN-Overview.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Overview) |
| P2.2 | Basics | — | creator | screen | [image](../screenshots/PN-Basics.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Basics) |
| P2.3 | Mood | — | creator | screen | [image](../screenshots/PN-Mood.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Mood) |
| P2.4 | Important dates | — | creator | screen | [image](../screenshots/PN-Dates.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Dates) |
| P2.5 | Highlights | — | creator | screen | [image](../screenshots/PN-Highlights.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Highlights) |
| P2.6 | In the press | star one to feature | creator | screen | [image](../screenshots/PN-Press.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Press) |
| P2.7 | Reach | — | creator | screen | [image](../screenshots/PN-Reach.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Reach) |
| P2.8 | Audience | each group adds to 100% | creator | screen | [image](../screenshots/PN-Audience.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Audience) |
| P2.8b | Audience | a breakdown over 100%, Balance shows | creator | state | [image](../screenshots/PN-Audience-Off.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Audience-Off) |
| P2.8c | Audience | new project, suggested places | creator | state | [image](../screenshots/PN-Audience-New.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Audience-New) |
| P2.9 | Gallery | — | creator | screen | [image](../screenshots/PN-Gallery-Filled.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Gallery-Filled) |
| P2.10 | Contact | — | creator | screen | [image](../screenshots/PN-Contact.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Contact) |

### Packages

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| P3.1 | Packages page with groups | — | creator | screen | [image](../screenshots/PN-Pkg-Cards.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Pkg-Cards) |
| P3.2 | New group | your image or text | creator | screen | [image](../screenshots/PG-Group-New.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Group-New) |
| P3.3 | Edit group | your image, pins | creator | screen | [image](../screenshots/PG-Group-Upload.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Group-Upload) |
| P3.4 | Placing a pin | — | creator | screen | [image](../screenshots/PG-Group-Pin.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Group-Pin) |
| P3.5 | Edit group | text cover | creator | screen | [image](../screenshots/PG-Group-Text.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Group-Text) |
| P3.6 | Edit package | — | creator | screen | [image](../screenshots/PG-Package-Edit.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Package-Edit) |
| P3.7 | Matrix | set what each package includes, per session, month or contract | creator | screen | [image](../screenshots/PN-Pkg-Compare.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Pkg-Compare) |
| P3.8 | Matrix | editing a cell | creator | state | [image](../screenshots/PN-Pkg-Compare-Edit.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Pkg-Compare-Edit) |
| P3.8b | Matrix | full screen | creator | state | [image](../screenshots/PN-Pkg-Matrix-Full.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Pkg-Matrix-Full) |
| P3.9 | Edit package | pay over time with a fee | creator | screen | [image](../screenshots/PG-Package-Pay.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Package-Pay) |
| P3.10 | Deliverables library | — | creator | screen | [image](../screenshots/PG-Deliverables.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PG-Deliverables) |
| P3.11 | Sponsor preview | — | creator | screen | [image](../screenshots/PN-Project-Preview-Packages.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-Project-Preview-Packages) |

### New project

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| P4.1 | New project | one page | creator | screen | [image](../screenshots/CR-NewProject.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewProject) |
| P4.2 | Filled from a deck | — | creator | screen | [image](../screenshots/CR-NewProject-Filled.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewProject-Filled) |
| P4.3 | Missing fields | — | creator | state | [image](../screenshots/CR-NewProject-Error.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-NewProject-Error) |
| P4.4 | Created | draft in the editor | creator | state | [image](../screenshots/PN-New-Overview.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-New-Overview) |
| P4.5 | Created | add the first package | creator | state | [image](../screenshots/PN-New-Packages.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-PN-New-Packages) |

### Guided setup

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| P5.1 | First time | how a project works | creator | state | [image](../screenshots/OB-Project-FirstTime.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Project-FirstTime) |
| P5.2 | Returning | starts at Basics | creator | state | [image](../screenshots/OB-Project-Returning.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Project-Returning) |
| P5.3 | Basics | filled | creator | screen | [image](../screenshots/ProjectOnboarding-BasicsFilled.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-ProjectOnboarding-BasicsFilled) |
| P5.4 | Mood | star the main one | creator | screen | [image](../screenshots/OB-Project-Mood.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Project-Mood) |
| P5.5 | Mood picked | — | creator | screen | [image](../screenshots/OB-Project-MoodPicked.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-OB-Project-MoodPicked) |
| P5.6 | Audience & reach | — | creator | screen | [image](../screenshots/ProjectOnboarding-Audience.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-ProjectOnboarding-Audience) |
| P5.7 | Review | — | creator | screen | [image](../screenshots/ProjectOnboarding-Review.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-ProjectOnboarding-Review) |
| P5.8 | Review | steps skipped | creator | state | [image](../screenshots/ProjectOnboarding-ReviewSkipped.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-ProjectOnboarding-ReviewSkipped) |

## Sponsorships · creator

### Sponsor requests

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| S1 | Sponsor requests | your turn | creator | screen | [image](../screenshots/CR-Requests.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Requests) |
| S2 | A request | your turn (accept, counter, decline) | creator | screen | [image](../screenshots/CR-Request-Review.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Request-Review) |
| S3 | Your counter-offer | waiting on the sponsor | creator | state | [image](../screenshots/CR-Request-Waiting.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Request-Waiting) |
| S4 | Accepted | open the sponsorship | creator | screen | [image](../screenshots/CR-Requests-Accepted.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Requests-Accepted) |

### Sponsorship workspace

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| S5 | Sponsorship | dashboard | creator | screen | [image](../screenshots/CR-Sponsorship-Dashboard.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Sponsorship-Dashboard) |
| S6 | Sponsorship | deliverables, add proof and labels | creator | screen | [image](../screenshots/CG-Deliv-Proof-Creator.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Proof-Creator) |
| S6b | Sponsorship | deliverables for another creator (Maya) | creator | screen | [image](../screenshots/CG-Deliv-Creator.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CG-Deliv-Creator) |
| S7 | Sponsorship | tasks | creator | screen | [image](../screenshots/CR-Sponsorship-Tasks.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Sponsorship-Tasks) |
| S8 | Sponsorship | files | creator | screen | [image](../screenshots/CR-Sponsorship-Files.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Sponsorship-Files) |
| S9 | Sponsorship | brief & contract | creator | screen | [image](../screenshots/CR-Sponsorship-Brief.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-CR-Sponsorship-Brief) |

## Prototype

### Start here

| Id | Screen | State | Role | Kind | Screenshot | Live |
|---|---|---|---|---|---|---|
| S0 | Prototype | start here | both | screen | [image](../screenshots/Start.webp) | [open](https://claude.ai/artifact/4csbFjHvF4kmyc8okjGoyt#play-Start) |
