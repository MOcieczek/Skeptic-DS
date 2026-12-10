# Usage — which component, and when

`README.md` documents each component's API; `COMPOSITION.md` documents how
components assemble into page-level organisms. This file sits between the
two: for a given product need, which component is the right one, and why —
especially where two or three components look interchangeable at first
glance (Modal vs. Drawer vs. Popover, Switch vs. Checkbox, Badge vs. Chip,
...).

Every claim below is grounded in one of three kinds of source, named inline:

1. **This system's own `.meta.ts` files** — each component's `usage.do`/
   `dont` fields, already written against this system's real Figma source
   and product screens. Where a component's own file already answers "when
   to use this," that's cited as `<Name>.meta.ts`, not re-derived.
2. **Base UI's own docs** (`node_modules/@base-ui/react/docs/react/`) —
   authoritative for what each primitive *is* (e.g. Alert Dialog "requires a
   user response," Drawer "slides in from the edge with swipe gestures"),
   even though Base UI's docs are mostly API reference and rarely argue a
   UX case for one pattern over another.
3. **Published guidance from established component libraries and UX
   research** — Material Design, Ant Design, Nielsen Norman Group (NN/g),
   and a few others — cited by name next to the specific claim, for the
   comparative judgment calls neither of the above settles (switch vs.
   checkbox, when a dropdown beats radio buttons, toast vs. snackbar
   timing). Where a search for a given comparison didn't turn up a clear,
   citable answer, that's said explicitly rather than guessed at.

If a rule below conflicts with a component's own `.meta.ts`, the `.meta.ts`
wins — it's closer to this system's real, shipped behavior.

## Decision guides

The comparisons that come up over and over. Read these before picking a
component for anything overlay-, selection-, or identity-shaped.

### Overlays — Modal, Drawer, Popover, Menu, Tooltip, Toast

| Need | Component | Why |
|---|---|---|
| A focused, page-blocking task (share, assign, confirm) | **Modal** | Centered, backdrop-dimmed, one task at a time (`Modal.meta.ts`). Matches Material Design's own framing of a dialog as a modal reserved for a critical decision or piece of information, used sparingly. |
| A multi-section surface (tabs, several labelled groups) | **Drawer** (`edge` variant) | Full-height, flush to an edge, backdrop, page-blocking — the extra space a Modal doesn't have (`Drawer.meta.ts`). |
| A supplementary panel the user can leave open alongside the page | **Drawer** (`floating` variant) | Inset, rounded on all 4 corners, no backdrop, non-blocking (`Drawer.meta.ts`). |
| Persistent chrome that should stay up regardless of outside clicks (an inspector, a tool palette) | **Panel** | No trigger, no open/close state, no dismissal — not an overlay in the Dialog sense at all (`Panel.meta.ts`). |
| A lightweight panel anchored to its trigger, dismissed on outside click | **Popover** | Anchored positioning, not modal (`Popover.meta.ts`; Base UI's own popover docs: "anchored to a button"). |
| A small dropdown of actions, a single-select switcher list, or a multi-select list of options (`Menu.CheckboxItem`) | **Menu** | Keyboard-navigable action/selection list anchored to a trigger (`Menu.meta.ts`; Base UI menu docs: "list of actions in a dropdown"). |
| A single-line hint on hover/focus, never required to complete a task | **Tooltip** | NN/g's tooltip guidelines are explicit that a tooltip must never carry information required to finish a task — if the content is load-bearing, it belongs on-screen (e.g. `Field.Description`), not in a tooltip. |
| A transient, passive notification that doesn't require a response | **Toast** | `Toast.meta.ts`: "not a confirmation dialog." Material Design's snackbar guidance (the closest documented analogue) allows at most one on screen at a time, with at most one action, and no "Dismiss"/"Cancel" action — Skeptic DS's Toast follows the same restraint (one line of text, `Close` or `Action`, never both). |

Base UI's own component set independently draws the same lines: Dialog is
generic, Alert Dialog "requires a user response to proceed," Drawer adds
swipe-to-dismiss gestures Popover and Tooltip don't need, and Popover is
explicitly "anchored to a button" rather than centered — all consistent
with how this system has split Modal/Drawer/Popover/Menu/Tooltip/Toast
apart rather than collapsing them into one configurable overlay.

### Selection controls — Checkbox, Radio, Switch, Select, Toggle/ToggleGroup, Tabs

The industry-standard split (Ant Design's docs draw this distinction
explicitly, and Material Design's selection-controls guidance agrees on the
single-option case) is about **when the change takes effect** and **how
many options there are**, not just "checkbox vs. circle":

- **Switch** — a setting that takes effect immediately, with no separate
  save/submit step (`Switch.meta.ts`: "don't use Switch for a binary choice
  that submits a form on its own — prefer Checkbox there"). This mirrors
  Ant Design's own distinction almost exactly: their docs describe Switch
  as applying its change the moment it's toggled, while a single Checkbox
  used the same way still implies a value to be collected and submitted.
- **Checkbox** — one independent yes/no value, typically as part of a form
  that gets submitted, or one of several independently-selectable options
  in a **CheckboxGroup**. NN/g's checkboxes-vs-radio-buttons guidance
  (`nngroup.com/articles/checkboxes-design-guidelines`) is the standard
  citation that checkboxes and radio buttons are easily confused but
  behave differently: only one radio button in a group can ever be
  selected, while any number of checkboxes can be.
- **Radio** (always inside **RadioGroup**) — exactly one choice from a
  small, fully-visible set (`Radio.meta.ts`/`RadioGroup.meta.ts`).
- **Select** — exactly one choice from a list too long to show all at once.
  NN/g's dropdown-lists article declines to give one universal cutoff (what
  counts as "too many" depends on context), but is clear that for a
  *short* list, radio buttons beat a dropdown: every option is visible up
  front and a choice takes one click instead of two. `Select.meta.ts`
  separately flags that Select isn't the right tool for a long
  *filterable* list — that's a future Combobox.
- **Toggle / ToggleGroup** — a filter or view-setting presented as a row of
  mutually-relevant buttons, never a single button standing in for a
  Switch (`Toggle.meta.ts`, `ToggleGroup.meta.ts`: "a toggle is never a
  single button — it's always a group of at least two mutually-relevant
  choices"). `multiple` makes it behave like a row of independent
  Checkboxes (bold/italic/underline); without it, like a RadioGroup
  (day/week/month).
- **Tabs** — looks like ToggleGroup but is for *navigation* between
  panels/routes, not a filter or setting (`ToggleGroup.meta.ts`: "don't use
  ToggleGroup for navigation between pages/routes — that's Tabs").

### Identity and media — Avatar, Thumbnail, ImagePlaceholder

Shape and subject decide this one, and it's fully settled by this system's
own component docs, not an external citation:

- **Avatar** — circular, always a real person (`Avatar.meta.ts`).
- **Thumbnail** — square, everything that isn't a person: a brand/client
  logo, a decorative icon tile, a status tile (`Thumbnail.meta.ts`).
- **ImagePlaceholder** — a real content image at its own (often non-square)
  dimensions — a cover photo, a hero banner — not an identity tile at all.
  With a `src` it shows the image; with no `src`, or once it fails to load,
  it shows the empty/missing-image state in the same box
  (`ImagePlaceholder.meta.ts`).

### Labels and status — Badge, Chip

Ant Design's own docs (`ant.design/components/tag`, `ant.design/components/badge`)
separate these the same way Skeptic DS does: **Tag** (Skeptic DS's `Badge`
component, which Figma calls "Tag") is for marking/categorizing a piece of
content inline with it, while **Badge** in Ant Design's sense — a small
numeric/status marker attached to *another* element, commonly a
notification count on an avatar or icon — is closer to what Skeptic DS's
`Chip` with `statusColor` does, or to `Toast`, depending on whether the
signal is persistent or transient. Concretely, in this system:

- **Badge** — non-interactive. `variant="tag"` is a small pill for labeling
  or categorizing content (e.g. a category label on a list row), using the
  pale `--sk-color-label-*` wash. `variant="status"` instead shows a small
  solid `--sk-color-swatch-*` dot next to a plain-toned label, for a fixed
  state ("Active"/"Paused") that should read as real colour — the same
  status-dot treatment as Chip's `statusColor`, just in a static pill.
- **Chip** — interactive (or at least composes with `render`/`onRemove`/
  `selected`). A richer pill composing an icon/status dot, a label, and an
  optional trailing remove button or disclosure glyph — for filters and
  removable/selectable tags. Its `statusColor` dot (`Chip.meta.ts`) can show
  a fixed status, or an arbitrary, stable colour per item (e.g. one per
  project in a filter row) — just not both in one group. Reach for Badge's `status` variant
  instead when the pill itself isn't clickable or removable.

Skeptic DS doesn't have a numeric notification-count badge (the thing
Material/Ant Design call "Badge" proper, e.g. an unread-count dot on an
Avatar) as a separate component yet — if a product needs one, it's a
candidate to add, not something to improvise from `Badge` or `Chip`.

### Flat containers — Card, Panel, ListItem, Toolbar

All four are "no particular opinion on page position" surfaces, but for
different jobs:

- **Card** — content that rests on the page, in its normal flow
  (`Card.meta.ts`): border only, never a shadow, since shadow in this
  system is reserved for things that float above the page's stacking
  context. Put its text in `Card.Content` with `Card.Title` /
  `Card.Description` / `Card.Meta`; use `orientation="horizontal"` for an
  image-left link preview or compact card.
- **Panel** — a floating surface with real elevation (shadow) that stays
  open for as long as its parent renders it — no trigger, no dismissal
  (`Panel.meta.ts`).
- **ListItem** — one row in a list, not a general-purpose container at all
  (`ListItem.meta.ts`).
- **Toolbar** — a compact, floating pill of icon-only actions, grouped with
  `Separator` (`Toolbar.meta.ts`).

## Component reference by category

One line per component: what it's for and, where it isn't already obvious
from the name, the one thing most likely to get it confused with a
neighbor. Full props/variants are in `README.md`; full `do`/`dont` lists are
each component's own `.meta.ts`.

### Action

- **Button** — the one clickable action trigger in the system; every
  other interactive control (Toggle, Chip with `render`, Menu/Popover/
  Drawer triggers) composes a real `Button` underneath rather than
  reinventing button styling (`Button.meta.ts`).

### Input

- **Input** — a bare single-line text input; pair with `Field` for a
  label/description/error. Reach for **TextField** instead the moment the
  field needs a leading icon, a clear button, an info-tooltip, or an
  "Optional" marker (`Input.meta.ts`, `TextField.meta.ts`).
- **TextField** — the "batteries included" single-line field. Don't also
  reach for `Field` around it — it already composes its own label/helper/
  error (`TextField.meta.ts`).
- **Textarea** / **RichTextarea** — multi-line text. Use plain `Textarea`
  (+ `Field`) for an ordinary field; reach for `RichTextarea` only when the
  product wants a formatting toolbar above it — note that the toolbar is
  presentational only and the actual rich-text logic is the product's own
  to wire up (`RichTextarea.meta.ts`).
- **Search** — a search input with a built-in leading icon; it's the input
  only; the results panel/dropdown is composed separately (`Search.meta.ts`).
- **Checkbox** / **CheckboxGroup**, **Radio** / **RadioGroup**, **Switch**,
  **Select**, **Toggle** / **ToggleGroup** — see "Selection controls" above.
- **DatePicker** — single-date selection via a one-month calendar grid; not
  a range picker (`DatePicker.meta.ts`).
- **Dropzone** — a click-or-drag file-upload target plus `Dropzone.FileItem`
  rows for the resulting list. Ant Design's own Upload component documents
  drag-and-drop as an *alternative* entry point alongside normal
  click-to-select, never a replacement for it — Skeptic DS's `Dropzone`
  follows the same pattern (`onFilesSelected` fires for either a drop or
  the native picker) (`Dropzone.meta.ts`).
- **Field** / **Fieldset** (via Base UI) / **Form** — the plumbing that
  gives any control a label, description, and validation error, and that
  consolidates form-level error state (`Field.meta.ts`, `Form.meta.ts`).

### Display

- **Avatar**, **Thumbnail**, **ImagePlaceholder** — see
  "Identity and media" above.
- **Badge**, **Chip** — see "Labels and status" above. (`Badge`'s variants
  are `default`/`secondary`/`outline`/`destructive`/`tag`/`status`.)
- **Heading** — document structure (`level`) is independent of visual size
  (`size`) specifically so hierarchy and appearance can diverge without
  skipping heading levels for looks (`Heading.meta.ts`).
- **Text** — any body copy, label, or caption that isn't a Heading
  (`Text.meta.ts`).
- **Icon** — sizes and labels an arbitrary SVG from `iconoir-react`; pass
  `label` only when the icon alone conveys meaning (e.g. inside an
  icon-only Button) (`Icon.meta.ts`).
- **Progress** — a single 0–100 completion value, `linear` or `circular`.
  Material Design's progress-indicator guidance is the standard citation
  for the determinate/indeterminate split this component implements:
  determinate (`value` set) when the completion rate is knowable, like a
  file of known size uploading; indeterminate (`value={null}`) when the
  wait time can't be predicted. Not a multi-step/wizard tracker — that's a
  distinct, not-yet-built pattern (`Progress.meta.ts`).

### Overlay

- **Modal**, **Drawer**, **Popover**, **Menu**, **Toast** — see "Overlays"
  above.
- **Tooltip** — hover/focus hint only; see "Overlays" above for the NN/g
  citation on what must never live in one. Still a flat Phase-1 component
  with no `.meta.ts` yet.

### Layout

- **Canvas** — the page's content-bearing surface, directly under `TopBar`;
  holds its children to the shared `672px` reading column
  (`--sk-layout-content-max-width`) regardless of the canvas's own width
  (`Canvas.meta.ts`).
- **TopBar** — the one page-level header: `Leading`/`Trailing` size to
  their own content, `Center` is a flexible slot (Search or a Tabs-like
  control) centered on the bar's own full width and capped to the same
  `672px` token `Canvas` uses (`TopBar.meta.ts`).
- **Card**, **Panel**, **ListItem**, **Toolbar** — see "Flat containers"
  above.
- **Stack** — the layout primitive for spacing a row/column of children
  with real space tokens; reach for it instead of ad-hoc flex CSS whenever
  you'd otherwise write a raw `gap`/`margin` value (`Stack.meta.ts`).

### Navigation

- **Tabs** — switching between panels within one page; see "Selection
  controls" above for how this differs from `ToggleGroup`.
- **Nav** — moving between pages from a side panel: a vertical list of
  full-width, left-aligned links, with `active` marking the current page
  and optional `trailing` helper text or a `Badge` on the right.
  Not `Button` (centred, no selected state, not a link) and not `Tabs`
  (panels within one page) (`Nav.meta.ts`).

### Utility

- **Separator** — a plain visual divider (horizontal or, with
  `orientation="vertical"`, a toolbar-style group divider). Still a flat
  Phase-1 component with no `.meta.ts` yet.
- **ScrollArea** — a styled scroll container wrapping Base UI's primitive.
  Still a flat Phase-1 component with no `.meta.ts` yet.
- **VisuallyHidden** — screen-reader-only content, e.g. an accessible name
  for an icon-only control that has no visible label
  (`VisuallyHidden.meta.ts`).

## Gaps and open questions

A few places where this pass found genuine ambiguity rather than a settled
answer — flagged here instead of resolved by guessing:

- **Separator, ScrollArea, Tooltip** have no `.meta.ts` yet (they're still
  flat Phase-1 files per `CLAUDE.md`'s migration note). Their usage guidance
  above comes from reading their source directly, not from an existing
  `do`/`dont` list — worth promoting to full folder convention (which would
  include writing their `.meta.ts`) before leaning on them much further.
- **Material Design's current (M3) documentation doesn't spell out the
  switch-vs-checkbox "immediate effect" rule in the pages this research
  could reach** — that rule is well attested across Ant Design, Apple's
  Human Interface Guidelines, and several other design systems, and
  matches `Switch.meta.ts`'s own existing guidance, but if a stricter
  citation is needed later, check `m3.material.io`'s selection-controls
  page directly rather than citing this file for it.
- **Material's own badge guidance** (a small numeric/status marker
  attached to another element) **wasn't directly reachable** in this
  research either; the comparison to Skeptic DS's `Chip`/`Badge` pair above
  leans more on Ant Design's parallel Tag/Badge split, which this system's
  actual components map onto more closely anyway.
- **No source search here produced a Nielsen Norman Group article on toast/
  snackbar timing specifically** (the NN/g tooltip and checkbox/radio
  articles were reachable; a dedicated NN/g toast article either doesn't
  exist or didn't surface) — the toast guidance above leans on Material
  Design's snackbar rules instead, which is a reasonable but not identical
  stand-in (Material's own "snackbar" isn't quite the same pattern as this
  system's `Toast`, which has no persistent-until-dismissed behavior).
