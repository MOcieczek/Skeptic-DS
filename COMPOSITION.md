# Composition — how components assemble into organisms

`README.md`'s table documents standalone components. This file documents the
rules for putting them *together* — page-level shell, section rhythm, and the
organism patterns Figma encodes but that don't show up in any single
component's props. Read this before assembling a page-level surface (a
dashboard, a list, a settings panel, a share dialog, an app header), not just
before using one control.

Sources:
- Figma file `AJPzuCmMMjpqcGoeAmmqyT` ("Archive"), canvas `Components`
  (node `1:21543`), frames `Organisms / Header` (`1:22699`),
  `Organisms / Content. Edit mode` / `. View mode` (`1:23100` / `1:23163`),
  `Organisms / Modal, Popover` (`1:23323`), `Organisms / Drawer` (`1:3494`).
- Figma file `AJPzuCmMMjpqcGoeAmmqyT` ("Product-Inspo-2"), frames `Drawer`
  (`1:7509` — a floating, non-blocking panel; a fuller analytics pass of the
  same panel, with a KPI row, a plan-breakdown table, a phase-duration table,
  and two comparison tables, is `182:47482`), `Dashboard` (`96:16930`), a
  standalone templates `List` (`96:19236`), and `Settings` (`166:46735` —
  the edge Drawer placed in a real page; its Members tab — invite-by-email,
  a team list, a radio + checkbox access-control section — is the one
  rebuilt in `visual-references/`).
- A handful of plain screenshots of the same reference product's live UI (no
  Figma node — pasted captures, not design frames), covering patterns the
  frames above don't: a Modal's nested checklist content (§7), a Popover's
  tabs+file-list and role-assignment patterns (§8), a floating Drawer's
  analytics card (§9), a fuller Content detail page (§10), and a dedicated
  Settings page shell (§11).

These sources belong to an external reference product, used here only to
derive layout/spacing/behavior rules, not to showcase it. The screenshots
themselves were a temporary working aid, not meant to live in this repo
long-term, and have since been removed; every name, company, and piece of
content quoted below (in prose or code samples) is invented for this DS's
own examples, never copied from the source.

[`visual-references/`](./visual-references/) rebuilds eight of the organisms
below — Dashboard, Modal, Popover, both Drawer variants, Settings, Content,
and a checklist Modal — out of real, live `@skeptic-ds/ui` components (viewed
in the Design Canvas app), rather than a screenshot. Read it alongside
whichever section you're assembling from.

## 1. Screen composition — the shell

General rules for a whole page, confirmed identically across the Dashboard
and Settings screens — read this before §§4–11, which are about one
organism at a time.

- **App shell**: a fixed `64px` header (see §4) across the full viewport
  width, then a content canvas filling the rest. The canvas sits on
  `--sk-color-surface` (white), the page chrome behind/around it on
  `--sk-color-bg-subtle` (`#f8f8f8`) — never render content straight on the
  muted page background at full-bleed; give it a surface, even if the inset
  is as small as this file's `8px`.
- **Content width**: a single reading/list column is **`672px`** — the same
  width for a dashboard section, a standalone list, or a form, regardless of
  how wide the canvas itself is. Don't stretch a list or a form to the full
  canvas width; left-align (or center) a `672px` column instead. A detail
  panel docked beside that column (the floating Drawer, §9) lives in the
  canvas's remaining width.
- **Vertical rhythm** — two gap sizes do almost all of it:
  - **Label → content: `24px`** (`--sk-space-8`) between a section's heading
    and the content under it (confirmed repeatedly: "Recent plans" → its
    list, "Knowledge base" → its cards, "Templates" → its chips/list).
  - **Section → section: a generous `32`–`48px`** — confirmed at a clean
    `48px` between every major Dashboard section (greeting → status row →
    "Recent plans" → "Knowledge base" → "Templates"). This is the same
    "looser between groups than within one" rule §9 already documents for a
    Drawer's internal sections — it holds at the whole-page level too.
  - **Within a list: no extra gap at all** — see §6. A row's own padding is
    the only vertical rhythm there; rows butt directly against each other.
- **How the primitives relate**: a page is the Header plus one or more
  sections. A section is a heading (§5/§6's `heading-3`-family tokens) plus
  either a flat card grid or a List. Overlays (Modal/Popover/Drawer, §2)
  stack on top of all of this in their own `Portal` — never inside a List
  row's own stacking context, and never full-bleed across the canvas inset
  described above.

## 2. Choosing an overlay primitive

| | Blocks the page | Backdrop | Anchor | Shadow | Radius |
| --- | --- | --- | --- | --- | --- |
| `Modal` | Yes | `Modal.Backdrop` | Centered | `level-3` | `xxl`, all corners |
| `Drawer` `variant="edge"` (default) | Yes | `Drawer.Backdrop` | Right edge, full height | `level-3` | `xxl`, left corners only |
| `Drawer` `variant="floating"` | **No** | none | Inset from the viewport edges | `level-2` | `xl`, all corners |
| `Popover` | No | none | Trigger | `level-3` | `xxl` |
| `Tooltip` | No | none | Trigger | `level-3` | — |

- **`Modal`** — a focused, short task: share, confirm, a single form. Figma's
  Modal variants (`Share`, `Overview-Tasks`, `My tasks`, `Choose type`) are
  all single-purpose and centered.
- **`Drawer` `edge`** — the same "blocks the page" weight as Modal, but for
  content with *more than one labelled section or a tab strip* — Figma's
  `Organisms / Drawer` is a full settings surface (Header → Tabs → stacked
  sections), not a single task. If a Modal has grown tabs, switch to this
  instead of widening the Modal.
- **`Drawer` `floating`** — the odd one out: **non-blocking**. Figma's
  "Template Insights" panel (`1:7509`) is rounded on all 4 corners, inset
  from the viewport edges, and has no backdrop at all — the user can leave
  it open and keep working the page (or a List, §6) behind it. Reach for
  this over the `edge` variant or a Modal specifically when the task does
  **not** require the user's attention before they return to the page — a
  detail/insights panel, not a settings form. See §9 for the full spec.
- **`Popover`** — anchored, non-blocking, dismisses on outside click: the
  `Assign`/`Due date`/`Color picker` variants. No backdrop, no page dimming.
- **`Tooltip`** — anchored, non-blocking, hover-triggered, text only. Already
  in the system; unchanged by this pass.

A small account/org-switcher dropdown menu also shows up repeatedly in the
newer file (profile menu, workspace switcher) — this is a `Menu`, not built
yet (see README's "Next candidates"). Its measured corner radius is `10px`,
which doesn't land on any step of our radius scale; when `Menu` is built,
round to `radius-xl` (12px, matching `Select`'s own dropdown) rather than
introducing a one-off token for a value nothing else in the file repeats.

Don't nest one overlay type inside another's popup (a Popover inside a
Modal's content is fine as *content*, but don't open a second Modal from
inside a Modal, or a Drawer from inside a Drawer).

## 3. Elevation & layering

The token scale (`packages/tokens/src/core/shadow.json`) has three
purpose-built "level" tokens for floating surfaces, plus general-purpose
`xs`/`sm`/`md`/`lg` ones. Before this pass only `level-3` had a real
consumer — `level-1` and `level-2` were documented but unused, the same gap
this file already called out for `level-3` itself:

| Token | Weight | Used by |
| --- | --- | --- |
| `--sk-shadow-level-1` | lightest — hairline + tight 4px blur | reserved; no shipped consumer yet |
| `--sk-shadow-level-2` | medium — hairline + soft 24px ambient blur | `Drawer.Popup[variant="floating"]` — its measured shadow (`0 0 1px rgba(0,0,0,.3)` + `0 4px 20px rgba(0,0,0,.1)`) is exactly this shape |
| `--sk-shadow-level-3` | heaviest — 3-layer, 40px blur, lifted 12px | `Select.Popup`, `Modal.Popup`, `Popover.Popup`, `Drawer.Popup[variant="edge"]`, `Tooltip` — every page-blocking or trigger-anchored-and-dismissing surface |

z-index follows the same blocking/non-blocking split, not "is it a Drawer":

| Token | Used by |
| --- | --- |
| `--sk-z-index-popover` (50) | `Tooltip`, `Select`, `Popover`, **`Drawer` `floating`** — anchored or floating, non-blocking |
| `--sk-z-index-modal` (55) | `Modal`, **`Drawer` `edge`** — page-blocking, above any popover left open on the page behind them |
| `--sk-z-index-toast` (60) | `Toast` — always on top, including over an open Modal/Drawer |

Corner radius scales with how "full-bleed" the surface is:

- `--sk-radius-xxl` (16px) — `Modal.Popup`, `Popover.Popup`, `Drawer.Popup[variant="edge"]`: page-blocking, full-bleed-weight takeover surfaces.
- `--sk-radius-xl` (12px) — everything one weight down: smaller control popups (`Select.Popup`), list rows (§6), and — confirmed directly from `1:7509` — the floating Drawer's own outer panel *and* the cards nested inside it. A floating panel reads as "list/control popup" weight, not "full takeover" weight, even though it's still a `Drawer`.

One more rule confirmed by the Dashboard (§5): **a flat card resting directly
on the page canvas uses a border only, never a shadow.** Shadow is reserved
for a surface floating *above* the canvas's own stacking context (every row
in the table above); a card that's part of the page content itself — even
one with its own internal padding and rounded corners — stays flat.

## 4. Header

`Organisms / Header` is the app's top bar — not a component in this system
(no current product need for a configurable one), but the layout rule
matters if you build a product header with `Stack` + existing atoms. Confirmed
identically on the Dashboard and Settings screens in the newer file, so this
is a stable, reusable top-bar pattern across the whole product, not specific
to one screen:

- Height `64px`, horizontal page padding `16px` (`--sk-space-6`), content
  top offset `12px`.
- Left cluster: a `Thumbnail.Root` (default `size="lg"`/`shape="square"`) +
  name/subtitle column
  (name: `--sk-typography-body-lg-medium`, `--sk-color-fg`; subtitle:
  `--sk-typography-caption`, `--sk-color-fg-muted`), gap `16px`
  (`--sk-space-6`).
- A status chip next to the name is a full pill (`radius-full`), height
  `32px`, border `--sk-color-border-subtle`, text
  `--sk-typography-subhead`/`--sk-color-fg-muted`.
- Center: on the Header organism, a segmented `Tabs`-like control (not
  Skeptic DS's underline-style `Tabs` — a pill-track with the active segment
  lifted on a separate, much softer shadow than `shadow-level-3`; no token
  exists for this yet, add one if a product needs it). On the Dashboard/
  Settings screens, the same center slot instead holds the existing `Search`
  component at `672px` wide — both are valid center-slot occupants depending
  on the screen.
- Right cluster: secondary `Button`s (`variant="outline"`), a `1px` divider
  between the button group and a final primary `Button`
  (`variant="default"`), gap `8px` throughout — or, on Dashboard/Settings, a
  single `Thumbnail.Root shape="circle"` profile avatar.

## 5. Dashboard

Source: `96:16930`. A Dashboard is the Header (§4) plus a stack of sections
following §1's rhythm (`24px` label→content, `48px` section→section), each
one of two shapes:

- **A flat card grid** ("Knowledge base"): cards laid out in a row with
  `gap: --sk-space-6` (16px), each one `border: 1px solid
  --sk-color-border-subtle`, `border-radius: --sk-radius-xxl`,
  `padding: --sk-space-6`, internal `gap: --sk-space-6` — **no shadow** (see
  §3's flat-card rule). Inside: a `40px` circular icon tile
  (`--sk-color-accent`-ish, `radius-full`) with a centered `24px` icon, then
  a title (`--sk-typography-body-lg-medium`/`--sk-color-fg`) and a
  description (`--sk-typography-subhead`/`--sk-color-fg-muted`).
- **A List** ("Recent plans", "Templates") — see §6. Dashboard doesn't
  invent its own row layout; it's the List primitive under a heading.

Two more recurring pieces:

- **"View N more" row**: a full-width `Button variant="ghost"`, muted text,
  centered, no visible border — the existing ghost button already covers
  this affordance, nothing new needed.
- **Filter chips**: a row of the existing `Chip` component
  (`selected` for the active filter) sitting beside a section's heading,
  right-aligned on the same line — e.g. "My templates" / "Archive" beside
  "Templates".

A section heading itself ("Recent plans", "Knowledge base", "Templates") is
`--sk-typography-heading-3-medium` (18px, medium, snug line-height) —
distinct from `heading-3` (18px **semibold**), which this pass found used
instead for a card title nested inside a floating panel (§9). Both are new
tokens added this pass; see §12.

A status/integration summary row ("HubSpot synced ● · 3 connections") uses
the exact same anatomy as a List row (§6) — a List row isn't just for
plans/templates, it's the generic "row with a leading thumbnail and two-line
text" unit, reused anywhere a single status needs the same shape as a list
of many.

## 6. List

Source: `96:19236` (a standalone templates list), reused verbatim inside the
Dashboard (`96:16930`) and the Settings `edge` Drawer's team-members list
(`166:46735`). This is the single most-reused composition in the whole
system — don't invent a bespoke row layout per screen; compose this one from
`Stack` + existing atoms. There's no dedicated `ListItem` component yet (see
README's "Next candidates") — this is the recipe until one exists:

```
List item (Stack, direction="row", align="center", gap="6")
├─ Thumbnail.Root size="lg" (40px — the component's default)
│  shape="square" (default) for a brand/template/logo tile
│  shape="circle" for a person avatar — never mix the two for the same kind of entity
├─ Text column (flex: 1 0 0)
│  title   — body-lg-medium / fg
│  subtitle — subhead / fg-muted
│  (a status subtitle like "Active" pairs a small colored status icon with
│   this same muted subhead text — color lives on the icon, never the text)
└─ Actions (flush together, no gap — each ghost button already has its own
    padding): secondary Button(s), a ghost icon Button, a trailing "···"
    overflow Button
```

- Row padding: `--sk-space-5 --sk-space-6` (12px block / 16px inline).
  `border-radius: --sk-radius-xl` — rows are individually rounded even
  though they sit flush against their neighbors with no gap, so the radius
  only shows once a background is applied.
- **No gap between stacked rows.** A row's own block padding is the only
  vertical rhythm; this keeps a hover/selected fill flush against its
  neighbors with no visible seam between rows.
- Row background is transparent at rest, `--sk-color-bg-subtle` on hover —
  and that's also when the trailing `Actions` cluster fades in (hidden until
  hover in the source, to keep a resting row text-only).

## 7. Modal — internal layout

`Modal.Popup` is a bare flex column (`gap: --sk-space-6`, `padding:
--sk-space-8`) — it imposes no header/footer structure, matching how little
Figma's own Modal variants agree on one (some have a corner close button,
some don't; some have a title, `Choose type` doesn't). Compose it yourself:

```tsx
<Modal.Popup>
  <Stack direction="row" justify="between" align="center">
    <Modal.Title>…</Modal.Title>
    <Modal.Close render={<Button icon label="Close" variant="ghost" size="sm"><Xmark /></Button>} />
  </Stack>
  {/* body content */}
  <Stack direction="row" justify="end" gap="3">
    <Modal.Close render={<Button variant="secondary">Cancel</Button>} />
    <Button>Confirm</Button>
  </Stack>
</Modal.Popup>
```

- Title: `--sk-typography-body-lg-medium` / `--sk-color-fg` (applied by
  `Modal.Title` already).
- Description/body copy: `--sk-typography-subhead` /
  `--sk-color-fg-muted` (applied by `Modal.Description`).
- Actions row: right-aligned, `gap: --sk-space-3` (12px) between buttons —
  matches every Figma Modal variant that has a footer.

### Nested checklist / task-tree content

A fuller "plan overview" Modal nests this inside `Modal.Popup`, above the
footer, in place of a single flat body: a metadata row under the title
(`Start: …` / `Target: …`, dot-separated, muted text, with a chevron to
collapse it), a `Tabs` strip (`All tasks` / `My tasks` / `Resources`), then
a two-level checklist:

```
Phase row   (Stack, row, align="center", gap="3")
├─ status icon (check / ring-progress)
├─ phase name (body-lg-medium)
├─ "x/y tasks" count (muted, right-aligned)
└─ chevron (expand/collapse)
   └─ Task row, repeated, one step indented and visually lighter:
      ├─ status icon (smaller)
      ├─ task name
      ├─ due date (muted, right-aligned)
      └─ assignee Thumbnail (circle, sm)
```

There's no dedicated tree/checklist component yet (same gap as `ListItem`,
README's "Next candidates") — compose it from `Stack` rows, reusing the List
recipe (§6) for each row and just indenting + reducing weight for the nested
level, rather than inventing a second row shape.

A Modal footer doesn't have to be the right-aligned Cancel/Confirm pair the
code sample above shows — this Modal's footer is a left-aligned action
*toolbar* instead (`Complete`, `Do it later`, `Reassign`, `Comment`, each a
`Button` with a leading icon, flush together with no gap). Pick whichever
reads right for the task: a short confirm/cancel decision stays
right-aligned; a set of independent actions on one object reads better as a
left-aligned toolbar.

## 8. Popover — internal layout

`Popover.Popup` is tight — `padding: --sk-space-2` (4px), no imposed gap.
Figma's list-based popovers (`Assign`) nest list items *inside* that tight
padding with their own `radius-lg` (12px — one radius step down from the
popup's own `radius-xxl`/16px) and `padding: --sk-space-5 --sk-space-4`
(12px/8px): a "radius step-down" pattern — a nested interactive row takes
the parent surface's radius minus one step, not its own arbitrary value.
Apply the same step-down inside `Modal`/`Drawer` wherever you nest a
selectable row (list items, cards) inside their `radius-xxl` surface.

### Tabs + nested file-row list

A Popover's content can carry its own `Tabs`-like segmented switcher
(e.g. `Assigned to me` / `Everything` / `Files & forms`) near the top of
`Popover.Popup`, above a scrollable list. Below the switcher, group a parent
row (a task/checkbox-style row) with its file/form children nested under it,
each child reusing the List row recipe (§6) at the step-down radius above: a
leading file-type `Icon`, a two-line filename + `type • size` text column,
and a trailing text-button action (`Download`/`Copy`). An empty filtered
view gets one line of muted instructional text, not a blank Popup.

### Participants / role-assignment — observed, not yet buildable

A "Participants" Popover variant assigns people to named roles via
drag-and-drop: each role is a target box, empty/invalid when nothing's
assigned (dashed border, `--sk-color-danger`-tinted background, an inline
error row — danger icon + "Missing [Role]. Drag someone into this role").
Below the role targets, a plain member list reuses the List row recipe with
different trailing actions (a notification-bell toggle + an overflow `···`
icon instead of `Button`s). The footer is a sharing-controls row (a
text-style "Copy link" action, a `Checkbox`, and a trailing settings-style
dropdown), not the button pair §7 uses for Modal.

This is real material for a future pattern, but two of its pieces —
drag-and-drop reassignment and a settings-style dropdown control — don't
have an underlying primitive in this system yet (`Menu`, §2, is one;
drag-and-drop isn't scoped anywhere). Treat this as a flagged gap, not a
recipe to build from today: write the rule here once the missing primitives
exist, rather than approximating drag-and-drop with inert UI now.

## 9. Drawer — internal layout

Both variants share the same compound API
(`Drawer.Root/Trigger/Portal/Backdrop/Popup/Title/Description/Close`) and
differ only in `Drawer.Popup`'s `variant` prop, plus whether you render
`Drawer.Backdrop` and what `modal` you pass `Drawer.Root`.

`Drawer.Popup` scrolls by default (`overflow-y: auto`, bounded height in both
variants) — that part needs nothing from you. What it doesn't do on its own
is pin the header: since `Drawer.Popup` is a bare flex column with no
imposed header/footer (same philosophy as Modal, §7), a header row you add
yourself scrolls away with the rest of the content unless you pin it. On a
short screen with a lot of content, that reads as "the bottom is cut off and
I lost the close button too" even though scrolling up gets you back. **Pin
it**, the same way every example and the sandbox now does:

```tsx
<Stack
  direction="row" justify="between" align="center"
  style={{
    position: "sticky", top: 0, zIndex: 1,
    padding: "var(--sk-space-6) var(--sk-space-8)",
    background: "var(--sk-color-surface)",
    borderBottom: "1px solid var(--sk-color-border-subtle)",
  }}
>
  <Drawer.Title style={{ padding: 0 }}>…</Drawer.Title>
  <Drawer.Close render={<Button icon label="Close" variant="ghost" size="sm"><Xmark /></Button>} />
</Stack>
```

`position: sticky` needs an explicit `background` (the content scrolling
underneath would otherwise show through) and works here with no `top` offset
math because `Drawer.Popup` itself carries no padding — unlike Modal's
`Popup`, which pads the scroll container directly (`padding: --sk-space-8`
on `.Popup` itself, §7); a Modal whose content grows tall enough to need
this same pattern needs an extra `calc()` to cancel that padding out.
Modal's own "short, single-purpose task" scope means this rarely comes up —
Drawer's multi-section content is the case that actually needs it.

### `variant="edge"` (default) — full-height, page-blocking

Source: `1:3494`/`1:23323` (Archive) and `166:46735` (Settings, the same
pattern placed in a real page). Every instance (Plan Settings, Template
Settings) follows the same three-level structure inside the sliding panel:

```
Drawer.Popup
└─ Header row           (title + close, padding-inline: --sk-space-8)
└─ Tabs                 (full-width, padding-inline: --sk-space-8)
└─ Panel content, repeated per section:
   ├─ Section label row (+ optional info icon), padding-inline: --sk-space-8
   ├─ divider (1px, --sk-color-border-subtle)
   └─ section content    (grouped TextFields/SettingsGroup rows, gap: --sk-space-6)
```

- Sections stack with generous separation — Figma's own section gaps run
  `32px`–`48px` (`--sk-space-9`/beyond), noticeably looser than the `16px`
  gap used *inside* one section's fields. Use the bigger step between
  sections and the smaller one within a section — the same page-level rule
  §1 documents, just one level further in (section-to-section inside a
  Drawer, not field-to-field).
- A section label row ("Your team", "Who can access plans by default") uses
  `--sk-typography-subhead-medium` / `--sk-color-fg`, with the divider
  immediately below it before the section's content starts — don't put the
  divider above the label.
- The whole panel scrolls as one column (`overflow-y: auto` on
  `Drawer.Popup`) — don't give individual sections their own scroll
  containers.
- An access-control section (`166:46735`'s "Who can access plans by
  default") pairs a `RadioGroup`/standalone `Checkbox` with its label via
  `Field.Label` (flattened `FieldLabel`), not a raw `<label>` — but
  `Field.Label`/`Field.Item` throw ("`FieldRootContext` is missing") unless
  wrapped in a `Field.Root`, even with no `name` or validation wired up.
  Wrap each independent control/group in its own bare `Field.Root` (no
  `Fieldset` needed — this system doesn't have one — so skip the
  `Fieldset.Root(render={<RadioGroup />})` wrapper Base UI's own docs show).
  A sub-option that only applies once another control is checked (`166:46735`'s
  two checkboxes under "Only invited participants") is indented one step
  (`--sk-space-8`) and set in muted text, with no visual "disabled" treatment
  of its own — the DS has no conditional-field primitive, so this is a plain
  content composition, not a component state.

### `variant="floating"` — inset, non-blocking

Source: `1:7509` ("Template Insights"), measured directly: the root panel is
`rounded-[12px]` with a two-layer shadow (`0 0 1px rgba(0,0,0,.3)` hairline +
`0 4px 20px rgba(0,0,0,.1)` ambient) — exactly the shape of
`--sk-shadow-level-2` (§3), which had no real consumer before this pass.

```
Drawer.Popup[variant=floating]
└─ Header row   (bigger title — --sk-typography-headline-medium, 24px, not
                 the body-lg-medium the edge variant's title uses — + close;
                 its own bottom border is composed on the wrapping Stack,
                 the same way the edge variant's example already composes
                 its header row, not baked into Drawer.Title itself)
└─ Body, padding --sk-space-6 --sk-space-8, gap --sk-space-6, scrolls as one column:
   └─ a flat bordered "card" per metric/chart/table — border-subtle,
      radius-xl, padding --sk-space-6. There's no dedicated Card component
      yet (see README's "Next candidates"); compose one with a plain Stack
      + inline border/radius/padding, same recipe as a Dashboard flat card
      (§5) just at radius-xl instead of radius-xxl, since it's nested one
      level inside an already-xl surface rather than sitting on the page
      canvas directly.
```

- **No backdrop** — `<Drawer.Root modal={false}>`, and don't render
  `Drawer.Backdrop`. This is the deciding difference from every other
  overlay in this file: the page (and anything in a List, §6, behind it)
  stays interactive.
- Inset `--sk-space-6` (16px) from the viewport's top/right/bottom edges —
  a product choice, not a literal Figma measurement (the source frame is the
  panel by itself, not placed in page chrome), kept consistent with this
  file's other small fixed insets.
- Width caps at `608px`, wider than the edge variant's `480px` — this
  variant fits a two-column stat row and a chart that the edge variant's
  narrower settings forms never needed.
- `z-index: --sk-z-index-popover`, not `--sk-z-index-modal` — it doesn't
  block, so it belongs in the same tier as Popover/Tooltip/Select.

**Analytics summary card**: the floating Drawer's body can hold a whole stack
of these, each the same flat bordered-card shape §3 already specifies,
confirmed directly against the fuller `182:47482` frame:

- A KPI row: two stat cells side by side (label, a large value, a small
  `--sk-color-fg-success`/`-danger`-toned delta line underneath — "+4
  completed", "+76% vs previous").
- A chart card: a heading, then a small bar chart (a baseline-labeled
  y-axis, one bar emphasized with a dark tooltip popup on it showing two
  values separated by a `>`). There's no chart component in this system yet
  (README's "Next candidates") — leave an explicit, labelled placeholder
  here, not an approximation.
- A **table card** is buildable today, and isn't the same gap as the chart:
  a heading + muted one-line description, then a header row of column
  labels (muted, right-aligned for numeric columns) over a divider, then
  plain `Stack` rows reusing the List recipe's column shapes (§6) at a
  tighter row padding — a leading thumbnail + label on the left, muted or
  colored values right-aligned. `182:47482` has three of these: a
  plan-breakdown table (customer + started/finished/duration), a
  phase-duration table (phase name + duration), and a "speeding up phases"
  comparison table (plan + this-month/last-month + a success/danger
  `+N`/`-N` change cell, icon + colored text). A ranked "Top 3" variant of
  this same table (bold item name + muted category subtitle, two
  right-aligned values, no leading thumbnail) is also valid.
- A **paired stat-card row** ("Early momentum"): two of the KPI cells from
  the first bullet side by side, each followed by a status `Chip` instead of
  a delta line (e.g. "Nice job!" / "Room for improvement") — the same
  component used for the Dashboard's filter chips (§5), repurposed as a
  plain status label here (no `selected` state, not interactive).

`visual-references/reference-drawer-floating` builds one of each.

### Choosing between them

| | `edge` | `floating` |
| --- | --- | --- |
| Blocks the page | Yes | No |
| `Drawer.Backdrop` | rendered | not rendered |
| `Drawer.Root` | default `modal` | `modal={false}` |
| Shape | flush right, full height | inset on all 4 sides |
| Radius | `xxl`, left corners only | `xl`, all 4 corners |
| Shadow | `level-3` | `level-2` |
| z-index tier | `modal` (55) | `popover` (50) |
| Width cap | 480px | 608px |
| Title token | `body-lg-medium` | `headline-medium` |

## 10. Content

`Organisms / Content. Edit mode` / `. View mode` aren't overlays — they're
the editable-content-block pattern used *inside* a page body (an upload
slot, an embedded video, a link card, a form-submission summary). The one
reusable rule from the Figma frames: an empty/insertable block gets a dashed
`--sk-color-border-placeholder` outline at `radius-xl` (12px) with generous
internal padding (`--sk-space-8`, 24px) — this is exactly what `Dropzone`
already does, confirming `Dropzone` is the system's implementation of this
pattern.

A fuller "task detail" content page (a single piece of content plus its
metadata, read top to bottom) adds detail the Figma frames didn't carry:

- **Metadata row** under the title: icon + text pairs, dot-separated, muted
  — an author (`Icon` + name), a relative date (`Icon` + "Yesterday"), a
  visibility flag (`Icon` + "Internal only"). Same anatomy as the Header's
  status chip (§4) and a List row's status subtitle (§6): icon carries the
  meaning, text stays muted.
- **Upload grid**: `Dropzone` tiled in a grid (not just one full-width
  target) — each cell is either filled (paperclip icon + two-line filename,
  truncated), mid-upload (a circular percentage ring), or the dashed
  empty-slot (a centered `+`). Confirms `Dropzone` composes as a repeating
  grid cell as well as a single drop target.
- **Video block**: a plain rectangle placeholder with a centered circular
  play affordance, no component needed (a `Button`-shaped circle is enough);
  below it, a "Files to download" list reusing the same file-row recipe as
  Popover's Files & Forms tab (§8) — leading icon, two-line filename/meta,
  trailing `Download`.
- **Footer**: an action-button row (one primary + several secondary ghost
  buttons with leading icons — the same left-aligned toolbar shape as the
  Modal checklist's footer, §7) followed by a muted "Next up › [next item]"
  navigation hint, not part of the button row.

No new component needed for any of this — a future "Link card" / "Video
embed" block would follow `Dropzone`'s dashed-outline convention rather than
inventing a new one, and the metadata row / footer-navigation pieces above
are both just `Stack` + `Icon` + `Text`/`Button` compositions worth reusing
verbatim rather than re-deriving per screen.

## 11. Settings — dedicated page shell

Distinct from the edge-`Drawer` Settings pattern in §9 (a settings *panel*
layered over a page) — this is a dedicated page shell for a settings
*screen*, confirmed directly on the reference product's live UI:

- Reuses the page Header (§4) unchanged.
- Below it: a page title ("Settings", `--sk-typography-heading-1`), then a
  two-column layout — a left-nav column of plain text nav items (no
  dedicated nav component; the active item gets the same resting fill as a
  hovered List row, §6, at `radius-xl`) beside a right content column.
- Each content section: a heading, a one-line muted description, then
  stacked fields built from existing `Field`/`Input`/`TextField`, with a
  primary submit `Button` right-aligned under that *section's* fields — not
  a single global save button for the whole page (e.g. "Update profile"
  under a Profile tab, "Update settings" under an Organization tab).
- An image/logo upload row pairs a small preview (`Thumbnail.Root` —
  `shape="circle"` for a person's profile picture, `shape="square"` for a
  company logo, exactly the distinction `Thumbnail.meta.ts` already
  documents) with an "Upload new picture" `Button` and a secondary "Remove"
  `Button`.
- An inline notice box (an icon + explanatory text in a bordered container,
  used e.g. to explain that a logo auto-fills from a lookup service unless
  overridden) is a pattern this system doesn't have a component for yet —
  closest existing piece is `Field.Description`, but this is boxed and
  bordered, closer to a small banner. Flag as a future "Banner/Callout"
  candidate (README's "Next candidates") rather than approximating it with
  `Field.Description` today.

## 12. Typography roles used above

Two new semantic tokens were added this pass (both additive, both composed
from existing primitives — see `RULES.md`), plus one existing token gained a
missing letter-spacing value:

| Role | Token |
| --- | --- |
| Surface title (Modal/`edge`-Drawer header, Header's plan name, Dashboard card title) | `--sk-typography-body-lg-medium` |
| **Floating overlay's own title** (floating Drawer's "Template Insights", Settings' "Settings") | **`--sk-typography-headline-medium`** *(new)* |
| **Dashboard/page section heading** ("Recent plans", "Knowledge base", "Templates") | **`--sk-typography-heading-3-medium`** *(new)* |
| A card title nested inside a floating panel | `--sk-typography-heading-3` *(gained `letter-spacing: -0.26px` this pass — previously undocumented)* |
| Section label (Drawer section heads) | `--sk-typography-subhead-medium` |
| Body / secondary text | `--sk-typography-subhead` |
| Subtitle / caption (Header's "Template name") | `--sk-typography-caption` |
| Placeholder-weight body text (Search) | `--sk-typography-body-lg` |
| Page-level greeting ("Hey, Tomasz") | `--sk-typography-heading-1` |

## For Brand Canvas (or any consuming tool)

This file is prose, not a structured manifest — there's no JSON
composition schema yet, the same way there's no component manifest yet
(`CONTRACT.md` §3, planned for Phase 4). Read it the way you'd read any
design-system usage doc: as the rules an LLM or a human follows when
*assembling* components, on top of what each component's own `.meta.ts`
already states structurally (its `parts`, `props`, `componentTokens`).

Concretely, today:

- **The screen shell and rhythm** (§1), **which overlay to reach for** (§2),
  and **the elevation/z-index scale** (§3) are the sections worth encoding
  directly in a product-assembly prompt or rule file — they're decision
  rules and reusable numbers, not just description.
- **Per-organism layout** (§§4–11) is reference for *how* to assemble one,
  not a constraint-solver spec; treat it as prose context the same way you'd
  feed a style guide to an LLM doing layout, not as values to validate
  against programmatically.
- If/when programmatic validation of composition (e.g. "flag a Modal with
  more than one Tabs-worth of content") becomes a real need, that's a
  Phase 4+ addition alongside the component manifest in `CONTRACT.md` §3 —
  not scoped now, since nothing in the product needs it yet.

`CONTRACT.md` §6 points here; that's the one line to add to a Canvas
integration's reading list.
