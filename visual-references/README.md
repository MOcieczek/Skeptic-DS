# Visual references

Screenshots of organisms/pages that `COMPOSITION.md`'s rules were extracted
from (or that are candidates for future rules). These are a visual
supplement to the written rules, not a replacement — when assembling a new
product page or organism, read the relevant `COMPOSITION.md` section first,
then check the matching image here for anything the prose didn't fully
capture (exact spacing feel, hierarchy, how a real screen's content fills
the layout).

## Figma source frames

Source file: `Product-Inspo-2`
(`https://www.figma.com/design/AJPzuCmMMjpqcGoeAmmqyT/Product-Inspo-2`).
These are static reference captures, not live-synced to Figma — if the
source frames change, re-fetch the screenshot (`get_screenshot` on the node
ID below) and overwrite the file rather than adding a new one.

| Image                                          | Figma node  | `COMPOSITION.md` section                           |
| ----------------------------------------------- | ----------- | --------------------------------------------------- |
| [`dashboard.png`](./dashboard.png)             | `96:16930`   | §4 Header, §5 Dashboard                             |
| [`list.png`](./list.png)                       | `96:19236`   | §6 List                                             |
| [`drawer-floating.png`](./drawer-floating.png) | `1:7509`     | §9 Drawer — `floating` variant                      |
| [`drawer-opening.png`](./drawer-opening.png)   | `166:46735`  | §9 Drawer — `edge` variant (Settings/team members)  |

## Product screenshots

Captured directly from the live reference product (no Figma node — pasted
screenshots, not design frames). Some map to an existing `COMPOSITION.md`
section; others show a pattern that isn't written up yet — those are called
out below as candidates for a future `COMPOSITION.md` pass rather than
something to reverse-engineer on the fly.

| Image                                                                       | What it shows                                                                 | `COMPOSITION.md` section |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------- |
| [`drawer-template-insights-analytics.png`](./drawer-template-insights-analytics.png) | The floating Drawer with a denser analytics body — bar charts w/ tooltip, "Top 3" ranked table | §9 Drawer — `floating` variant, but the bar-chart/stat-table content block itself **isn't documented yet** |
| [`content-task-detail-upload.png`](./content-task-detail-upload.png)       | A task/content detail page: title, assignee+date metadata row, description, file-upload grid with progress, action-button row, "Next up" footer | §10 Content — this screenshot has far more detail than §10's current brief treatment |
| [`content-task-detail-video.png`](./content-task-detail-video.png)         | Same Content organism, video-embed + "Files to download" list variant instead of an upload grid | §10 Content |
| [`modal-plan-overview.png`](./modal-plan-overview.png)                     | A Modal showing a full plan overview: tabs (All/My tasks/Resources), expandable phase groups with progress, nested task rows with dates/avatars | §7 Modal — internal layout, but the nested checklist-tree content block isn't documented yet |
| [`popover-files-and-forms.png`](./popover-files-and-forms.png)             | A tabbed Popover ("Assigned to me / Everything / Files & forms") listing file/form rows with Download/Copy actions | §7 Popover — internal layout, but tabs-inside-a-popover + file-row list **isn't documented yet** |
| [`popover-participants.png`](./popover-participants.png)                   | A compact "Participants" panel: drag-to-assign role targets with a "Missing X" inline-error callout, member rows with avatar/name/email/notify/overflow, footer sharing controls | **Not yet documented** — closest existing pattern is §7 Popover, but the role-assignment + inline-validation treatment is new |
| [`settings-my-profile.png`](./settings-my-profile.png)                     | A full Settings **page** (not a Drawer): left-nav tabs (My Profile, Organization, Notifications, Members, Custom Attributes, Billing, Integrations, Sending Domain) + a profile form | **Not yet documented** — distinct from the Settings-in-an-edge-Drawer pattern in §9; this is a dedicated page shell with its own nav |
| [`settings-organization.png`](./settings-organization.png)                 | Same Settings page shell, "Organization" tab: logo upload, company name/website, brand color field | Same as above — **not yet documented** |

These are reference-only for now — treat the "not yet documented" rows as
raw material for a future `COMPOSITION.md` addition, not as rules to follow
silently. If a product page needs one of these patterns, write the rule
into `COMPOSITION.md` first (same as any other organism), rather than
copying pixel values straight off the screenshot.
