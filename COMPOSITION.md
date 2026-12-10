# Composition — how components assemble into organisms

`README.md`'s table documents standalone components. This file documents the
rules for putting them *together* — page-level shell, section rhythm, and the
organism patterns Figma encodes but that don't show up in any single
component's props. Read this before assembling a page-level surface (a
dashboard, a list, a settings panel, a share dialog, an app header), not just
before using one control.

**Before composing anything — a screen, a section, a single row — check
[`visual-references/`](./visual-references/) first.** It holds real, running
screens built from this exact system, plus the Python scripts that generate
them: a closer, already-correct, already-verified starting point than
deriving a pattern from this file's prose alone, even when a section below
describes the pattern you need in words. Concretely:

1. Open `visual-references/README.md` — it lists every reference screen with
   the `COMPOSITION.md` section(s) it demonstrates. Find one that's the same
   organism (List, Modal, Header, a settings page, ...) or close to it.
2. If one exists, start from its spec (`visual-references/specs/*.json`) and
   generator recipe (`visual-references/scripts/*.py`, especially
   `helpers.py`'s small composable builders — `list_row()`, `thumb()`,
   `icon_tile()`, `header()`, `canvas()`, `label_color()`, ...) rather than
   writing the composition from scratch. Reuse its helpers directly where you
   can; copy its *shape* where your content differs.
3. Only fall back to this file's prose, with no concrete reference to check
   against, when no visual reference covers the pattern you need — and even
   then, cross-check the result against each component's own `.meta.ts`
   (`do`/`dont` lists, `parts`, `props`) before treating it as finished.
4. If you had to invent a pattern this way, it's worth adding as a new visual
   reference (or flagging to the Skeptic DS maintainer to add one) — every
   pattern invented twice from prose instead of once from a saved example is
   a sign this file or `visual-references/` has a gap worth closing.

This is the single highest-leverage habit for matching this system's real
output: a worked example is concrete and already-correct; prose is read
differently by every session and leaves room to improvise exactly the
details (component choice, shape, color, width) that make the result look
"off-brand" even when every individual rule below was followed in isolation.

Sources:
- Figma file `AJPzuCmMMjpqcGoeAmmqyT` ("Archive"), canvas `Components`
  (node `1:21543`), frames `Organisms / Header` (`1:22699`),
  `Organisms / Content. Edit mode` / `. View mode` (`1:23100` / `1:23163`),
  `Organisms / Modal, Popover` (`1:23323`), `Organisms / Drawer` (`1:3494`).
- Figma file `AJPzuCmMMjpqcGoeAmmqyT` ("Product-Inspo-2"), frames `Drawer`
  (`1:7509` — a floating, non-blocking panel; fuller analytics passes of the
  same panel, with a KPI row, a plan-breakdown table, a phase-duration table,
  and two comparison tables, are `182:47482` and `103:64248` — the latter is
  the one `visual-references/reference-drawer-floating` is built from, since
  it's the more complete/higher-fidelity of the two), `Dashboard`
  (`96:16930`), a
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

- **App shell**: a fixed `64px` `TopBar` (see §4) across the full viewport
  width, then a content `Canvas` filling the rest. `Canvas` sits on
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
newer file (profile menu, workspace switcher) — this is `Menu` (built
against Figma node `1:4598`): `Menu.Popup` at `radius-xl` (12px, matching
`Select`'s own dropdown — the panel's own measured radius), a `Menu.RadioGroup`
of `Menu.RadioItem`s for the switcher's options (a trailing check on the
current one via `Menu.RadioItemIndicator`), then a `Menu.Separator` and a
plain `Menu.Item` for a trailing action ("Manage workspaces"). Item radius
rounds to `radius-lg` (8px) — one step below the popup's own `radius-xl`,
same "nested surface, one weight down" rule as `Card`/`Select.Item` — rather
than a one-off token for the measured `10px`.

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

`Organisms / Header` is the app's top bar — built as the `TopBar` component
(`TopBar.Root/.Leading/.Center/.Trailing`; `TopBar.Center` is a generic slot,
not locked to either Tabs or Search). Confirmed identically on the Dashboard
and Settings screens in the newer file, so this is a stable, reusable top-bar
pattern across the whole product, not specific to one screen:

- `TopBar.Root`: height `64px`, horizontal page padding `16px`
  (`--sk-space-6`), content top offset `12px`.
- `TopBar.Leading`: a `Thumbnail.Root` (default `size="lg"`, always square,
  showing the brand's icon/logo tile, not a photo) + name/subtitle column
  (name: `--sk-typography-body-lg-medium`, `--sk-color-fg`; subtitle:
  `--sk-typography-caption`, `--sk-color-fg-muted`), gap `16px`
  (`--sk-space-6`). The name isn't always static text: a product that lets
  a user switch between e.g. clients or workspaces without leaving the
  page composes it as a `Menu.Trigger`'d ghost `Button` (name + a trailing
  chevron, opening a `Menu.RadioGroup` of the available options) instead —
  see `TopBar`'s own `WithClientSwitcher` example. The subtitle stays plain
  text either way, and the trailing cluster's `Avatar.Root` (below) is the
  one identity tile in this organism that's a real person, so it's a photo
  (`Avatar.Image`), not an icon fallback, whenever one is available.
- A status chip next to the name is a full pill (`radius-full`), height
  `32px`, border `--sk-color-border-subtle`, text
  `--sk-typography-subhead`/`--sk-color-fg-muted`.
- `TopBar.Center`: on the Header organism, a segmented `Tabs`-like control
  (not Skeptic DS's underline-style `Tabs` — a pill-track with the active
  segment lifted on a separate, much softer shadow than `shadow-level-3`; no
  token exists for this yet, add one if a product needs it). On the
  Dashboard/Settings screens, the same center slot instead holds the
  existing `Search` component, given `style={{ width: "100%" }}` to fill the
  slot — both are valid center-slot occupants depending on the screen, and
  `TopBar.Center` doesn't lock to either, so any other content (e.g. a
  different filter/action row) works too. The slot itself is centered on
  `TopBar.Root`'s full width (not the space left between `Leading`/
  `Trailing`) and capped to `--sk-layout-content-max-width` (`672px`, the
  same token `Canvas`'s content column uses — see §1) — the component does
  this automatically now, so a consumer no longer needs to size `Search` by
  hand or pin `Leading`/`Trailing` to a fixed width to keep it aligned with
  the page content below (contrast §14's note on the Python reference
  generator, which still does its own arithmetic for this).
- `TopBar.Trailing`: secondary `Button`s (`variant="outline"`), a `1px`
  divider between the button group and a final primary `Button`
  (`variant="default"`), gap `8px` throughout — or, on Dashboard/Settings, a
  single `Avatar.Root` profile avatar.

## 5. Dashboard

Source: `96:16930`. A Dashboard is the Header (§4) plus a stack of sections
following §1's rhythm (`24px` label→content, `48px` section→section), each
one of two shapes:

- **A flat card grid** ("Knowledge base"): `Card` (default `radius="xxl"`)
  laid out in a row with `gap: --sk-space-6` (16px) between cards — no
  shadow (see §3's flat-card rule; `Card` never has a shadow option at all).
  Inside each `Card`: a `40px` circular icon tile
  (`--sk-color-accent`-ish, `radius-full`) with a centered `24px` icon, then
  a title (`--sk-typography-body-lg-medium`/`--sk-color-fg`) and a
  description (`--sk-typography-subhead`/`--sk-color-fg-muted`). **This icon
  tile is a plain `Stack`, never a `Thumbnail`** — there's no logo/avatar/image
  concept behind it, just a decorative icon, which is exactly the case
  `Thumbnail.meta.ts`'s don't-list calls out by name ("don't reach for
  Thumbnail for a decorative icon-only tile with no image concept — e.g. the
  Dashboard's circular icon cards"). `visual-references/reference-dashboard`'s
  `icon_tile()` helper is this recipe; don't reuse `thumb()`/`ThumbnailRoot`
  here just because both render as a colored circle.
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
system — don't invent a bespoke row layout per screen. A dedicated
`ListItem` component now implements it (`ListItem.Root/.Content/.Title/
.Subtitle/.Actions`) — reach for that instead of hand-composing `Stack` +
atoms per screen:

```tsx
<ListItem.Root>
  <Thumbnail.Root size="lg" aria-label="…" /* Avatar.Root instead for a person — never mix the two for the same kind of entity */>
    <Thumbnail.Fallback>…</Thumbnail.Fallback>
  </Thumbnail.Root>
  <ListItem.Content>
    <ListItem.Title>…</ListItem.Title>
    <ListItem.Subtitle>
      {/* plain muted Text, an Icon + muted Text pair for a status line like
          "Active" (color lives on the icon, never the text), or
          ListItem.Details for more than one fact on the line — see below */}
    </ListItem.Subtitle>
  </ListItem.Content>
  <ListItem.Trailing>
    {/* optional — persistent content, visible at rest: a thumbnail or two, a
        Badge, a count, a plain Button. Not for a hover-only action; that's
        ListItem.Actions below */}
  </ListItem.Trailing>
  <ListItem.Actions>
    {/* flush together, no gap — each ghost Button already has its own padding */}
  </ListItem.Actions>
</ListItem.Root>
```

- `ListItem.Root`'s padding (`--sk-space-5 --sk-space-6`, 12px block / 16px
  inline) and `border-radius: --sk-radius-xl` are baked in — rows are
  individually rounded even though they sit flush against their neighbors
  with no gap, so the radius only shows once the hover/selected background
  is applied.
- **Row content aligns with the surrounding page at rest; only the hover
  fill is wider.** `ListItem.Root` cancels its own inline padding with an
  equal negative margin (`margin: 0 calc(-1 * --sk-space-6)`), so a list's
  title/trailing text lines up with a heading or field above/below it — the
  row's padded box only becomes visible again as the hover/focus-within
  fill, which then runs `--sk-space-6` past the surrounding content on each
  side. This needs the parent to provide at least `--sk-space-6` of real
  inline room around the list (every page/Modal/Drawer content area in this
  system already does); a tighter container — `Popover.Popup`'s own
  `--sk-space-2` padding (§8) — will clip the fill or cause horizontal
  scroll, so don't drop a bare `ListItem` straight into one of those; keep
  using §8's own smaller, non-bleeding nested-row padding there instead.
- **No gap between stacked rows.** A row's own block padding is the only
  vertical rhythm; render consecutive `ListItem.Root`s directly after each
  other (no wrapping `Stack` gap) so a hover/selected fill stays flush
  against its neighbors with no visible seam between rows.
- `ListItem.Root`'s background is transparent at rest, `--sk-color-bg-subtle`
  on hover/focus-within — and that's also when `ListItem.Actions` fades in
  (hidden at rest, to keep a resting row text-only); this is built into the
  component's own CSS, not something a caller sets up.
- `ListItem.Title` always truncates to one line (ellipsis, never wrap) —
  also built in (COMPOSITION.md §14).
- **More than one small grey fact on the line** — a client name, a
  timestamp, a count — goes inside `ListItem.Details`, one child per fact:
  ```tsx
  <ListItem.Subtitle>
    <ListItem.Details>
      <Text size="md" variant="muted">Acme Corp</Text>
      <Text size="md" variant="muted">2 hours ago</Text>
    </ListItem.Details>
  </ListItem.Subtitle>
  ```
  `ListItem.Details` inserts a muted middle dot between its children
  automatically ("Acme Corp · 2 hours ago") — the same join the
  reference-screens generator already does with its own `muted()` helper
  (`visual-references/scripts/helpers.py`). Give each fact its own element;
  two bare strings side by side in JSX collapse into a single child before
  React sees them, so there'd be nothing to put a dot between.
- **The grey detail line can sit above the title instead of below it** —
  render `ListItem.Subtitle` before `ListItem.Title` inside
  `ListItem.Content`; nothing else about either part changes, since
  `ListItem.Content` is a plain flex column with no fixed child order.
- **`ListItem.Trailing` holds anything that should stay visible at rest** —
  a thumbnail or two, a `Badge`, a count, a plain `Button` — as opposed to
  `ListItem.Actions`, which is always hover/focus-only. It's a sibling of
  `ListItem.Content`, after it; when a row has both, put `Trailing` before
  `Actions` so the hover-reveal actions stay the rightmost thing. A row
  doesn't need a leading `Thumbnail` to use it — `ListItem.Root`'s children
  are all optional except `ListItem.Content`.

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
      └─ assignee Avatar (sm)
```

There's no dedicated tree/checklist component yet (README's "Next
candidates") — compose it from `ListItem` rows (§6) for each row and just
indenting + reducing weight for the nested level, rather than inventing a
second row shape.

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

This is real material for a future pattern, but one of its pieces —
drag-and-drop reassignment — doesn't have an underlying primitive in this
system yet and isn't scoped anywhere (the settings-style dropdown is now
buildable with `Menu`, §2). Treat the drag-and-drop half as a flagged gap,
not a recipe to build from today: write the rule here once it's scoped,
rather than approximating it with inert UI now.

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
   └─ a flat bordered `Card.Root radius="xl"` per metric/chart/table —
      border-subtle, radius-xl, padding --sk-space-6: one radius weight
      down from a Dashboard flat card (§5, `Card.Root radius="xxl"`), since it's
      nested one level inside an already-xl surface rather than sitting on
      the page canvas directly.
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
confirmed directly against the fuller `182:47482`/`103:64248` frames:

- A KPI row: two stat cells side by side (label, a large value, a small
  `--sk-color-fg-success`/`-danger`-toned delta line underneath — "+4
  completed", "+76% vs previous").
- A chart card: a heading, then a small bar chart (a baseline-labeled
  y-axis, one bar emphasized with a dark tooltip popup on it showing two
  values separated by a `>`). There's no chart component in this system yet
  (README's "Next candidates") — leave an explicit, labelled placeholder
  here, not an approximation. The same frame also has a colored segmented
  duration bar (visualizing phase-duration proportions) — same "no
  primitive yet" bucket, same placeholder rule.
- A **table card** is buildable today, and isn't the same gap as the chart:
  a heading + muted one-line description (optionally with a trailing
  action `Button`, e.g. "Export"), an optional filter row of one or two
  segmented `Tabs` (sort order, status — no visible panel content, they're
  a pure segmented-control look here), then a header row of column labels
  (muted, right-aligned for numeric columns) over a divider, then plain
  `Stack` rows reusing the List recipe's column shapes (§6) at a tighter
  row padding — a leading status `Icon` (not a thumbnail — this is a status
  table, not a people list) + label on the left, muted or colored values
  right-aligned. `103:64248` has three of these: a plan-breakdown table
  (status icon + customer + started/finished/duration), a phase-duration
  table (an emoji-prefixed phase name + duration), and a "speeding up
  phases" comparison table (plan + this-month/last-month + a change cell:
  a `Badge` `variant="tag"` colored `green`/`red`, with a leading
  chevron `Icon`, not plain colored text — it's a pill in the source, and
  `Badge`'s tag variant is exactly that). A ranked "Top 3" variant of this
  same table (bold item name + muted category subtitle, two right-aligned
  values, no leading icon) is also valid. A true sortable/expandable
  **DataTable** (clickable column headers, a per-row disclosure caret,
  row hover) is still a real gap — this recipe is its hand-built stand-in,
  not a full substitute.
- A **paired stat-card row** ("Early momentum"): two of the KPI cells from
  the first bullet side by side, each followed by a status `Badge`
  (`variant="tag"`, colored `green`/`yellow`) instead of a delta line (e.g.
  "Nice job!" / "Room for improvement") — `Badge`'s tag variant, not `Chip`:
  this is a plain status label, never a selectable filter.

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

### `Panel` — persistent, non-Dialog chrome

`Drawer variant="floating"` and `Panel` share a visual weight — `radius-xl`,
`shadow-level-2`, no backdrop — but answer different questions. `Drawer` is
still a Dialog underneath: it has a trigger, real open/close state, and
(even with no backdrop) Escape/focus-trap semantics that follow from being
a Dialog. `Panel` has none of that — it's a plain styled container, the
same architectural tier as `Card`, that renders for as long as its parent
renders it. Reach for it for chrome meant to persist alongside the content
it floats over rather than appear and disappear like an overlay: an
inspector, a layers list, a component picker on a canvas-style tool. It has
no opinion on its own position — inset it from a positioned wrapper the
consumer controls, the same way `Drawer`'s floating variant is inset
`--sk-space-6` from the viewport, or anchor it inside a canvas's own
coordinate space.

### `Toolbar` — a floating pill of actions

A compact companion to `Panel` for the same canvas-chrome use case: a pill
(`radius-full`, `shadow-level-2`) holding icon-only `Button`s in a row.
Group related actions together and separate unrelated groups with the
existing `Separator orientation="vertical"` — it already renders correctly
as a divider inside a flex row (`align-self: stretch` fills the row's
height) with no changes needed, so `Toolbar` doesn't invent its own
separator part. Like `Panel`, it has no position of its own; a consumer
typically fixes it to the bottom-center of a canvas.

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
  truncated), mid-upload (`Dropzone.FileItem`'s uploading state — a real
  circular percentage ring, `Progress variant="circular"`), or the dashed
  empty-slot (a centered `+`). Confirms `Dropzone` composes as a repeating
  grid cell as well as a single drop target.
- **Video block**: a plain rectangle placeholder with a centered circular
  play affordance, no component needed (a `Button`-shaped circle is enough);
  below it, a "Files to download" list reusing the same file-row recipe as
  Popover's Files & Forms tab (§8) — leading icon, two-line filename/meta,
  trailing `Download`.
- **Content image** (a cover photo, hero image, or any other arbitrary-aspect
  picture that's part of the content itself, not an identity tile): **not**
  `Thumbnail` — that component is a fixed-size, always-square logo/icon tile
  (a person's avatar is the circular `Avatar` instead) and will force-crop
  anything else (confirmed: a 672×420
  Brand Book cover forced through `Thumbnail` either clips to a tiny square
  or shows its fallback `color` bleeding around the edges, since `color` is
  documented as a fallback-only fill, not a frame for a real image —
  `Thumbnail.meta.ts`'s don't-list). Use `ImagePlaceholder` with a `src` instead:
  size it through its parent (a wrapping `Stack`/`div` at the content's
  actual dimensions) and let it fill that box via `fit`/`radius`.
  Reference: `visual-references/reference-content`, which uses it in
  place of the `cover_image()` Stack-and-background-image workaround this
  section used to recommend before the component existed. The same
  component covers the empty/missing-image state: with no `src` yet, or
  once a `src` fails to load, it shows a light-grey box with a centered
  icon that scales continuously with the box (not `Icon`'s fixed steps),
  with no size or corner shift.
  A **separate, smaller gap**: a Thumbnail-sized real-image preview with a
  deliberate colour mat behind it (e.g. colour-coding a file/asset by type,
  the image shown smaller than the tile with the colour visible around it)
  isn't buildable today either — `Thumbnail.Image` is always `100% × 100%`
  of the root (its CSS, §13), so there's no way for a colour to show behind
  it even intentionally. This is a different shape than both "identity
  fallback colour" and "big content image" above; flag it as its own gap
  (README's "Next candidates") rather than forcing it through `Thumbnail`'s
  `color` prop, which only ever works as an *absence*-of-image fallback.
- **Footer**: an action-button row (one primary + several secondary ghost
  buttons with leading icons — the same left-aligned toolbar shape as the
  Modal checklist's footer, §7) followed by a muted "Next up › [next item]"
  navigation hint, not part of the button row.

No new component is needed for most of this — a future "Link card" / "Video
embed" block would follow `Dropzone`'s dashed-outline convention rather than
inventing a new one, and the metadata row / footer-navigation pieces above
are both just `Stack` + `Icon` + `Text`/`Button` compositions worth reusing
verbatim rather than re-deriving per screen. The content-image case above is
the one real exception: flag it, don't approximate it with `Thumbnail`.

## 11. Settings — dedicated page shell

Distinct from the edge-`Drawer` Settings pattern in §9 (a settings *panel*
layered over a page) — this is a dedicated page shell for a settings
*screen*, confirmed directly on the reference product's live UI:

- Reuses the page Header (§4) unchanged.
- Below it: a page title ("Settings", `--sk-typography-heading-1`), then a
  two-column layout — a left-nav column built from `Nav` (`Nav.Root` +
  one `Nav.Item` per section; items are compact left-aligned rows at
  `radius-lg`; hover and the `active` item take a secondary Button's fill) beside a right content column.
- Each content section: a heading, a one-line muted description, then
  stacked fields built from existing `Field`/`Input`/`TextField`, with a
  primary submit `Button` right-aligned under that *section's* fields — not
  a single global save button for the whole page (e.g. "Update profile"
  under a Profile tab, "Update settings" under an Organization tab).
- An image/logo upload row pairs a small preview — `Avatar.Root` for a
  person's profile picture, `Thumbnail.Root` for a company logo, exactly the
  distinction `Avatar.meta.ts`/`Thumbnail.meta.ts` already document — with an
  "Upload new picture" `Button` and a secondary "Remove" `Button`.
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

## 13. Colour — tags, chips, avatars & thumbnails

A standing rule, not tied to one organism: whenever a `Badge` `variant="tag"`,
a `Chip`'s dot or a `Thumbnail` fallback tile stands for something with **no inherent
status or brand meaning** — a person's initials, a customer with no logo
yet, a plain category label — reach for colour instead of defaulting
everything to the same neutral gray. Pick one of the system's 8 colours —
`red`, `green`, `yellow`, `blue`, `purple`, `pink`, `teal`, `orange` (not
`gray`, which this rule exists to get away from) — pseudo-randomly per
entity, e.g. hashed from its name/id, so the same person or customer always
lands on the same colour across a session instead of reshuffling on every
render.

`Badge`, `Chip` and `Thumbnail` share this 8-colour vocabulary but **not the same
tokens** — each keeps its own component's established look:

- `Badge`'s `tag` variant stays on `--sk-color-label-*` — its existing soft,
  pastel-tinted pairing (a light tint background, a saturated text colour).
  This never changes, whether the tag is semantic (`Active`, a change-pill)
  or a plain category label picked by this rule — a `Badge` is a small
  typographic label and stays low-key.
- `Thumbnail`'s `color` prop is a *separate*, more saturated token family,
  `--sk-color-swatch-*` (e.g. `--sk-color-swatch-pink-bg` is `#db2777`, not
  a pastel tint), paired with white text (dark text for `yellow`, the one
  hue too light for white to sit on). An avatar/logo tile is a bigger,
  identity-carrying shape and is meant to read as real colour against this
  system's light-gray surfaces — that's the whole point of giving it one.
- `Chip`'s `statusColor` dot uses the same saturated `--sk-color-swatch-*`
  family as `Thumbnail`, since a small dot needs real colour to be seen.

- **Applies to**: a person's/company's `Thumbnail` fallback (initials or a
  generic icon — never a tile showing a real uploaded image, and via
  `--sk-color-swatch-*`), and a `Badge` `tag` that's a plain category/topic
  label (via the ordinary `--sk-color-label-*`, same as any other tag), and
  a `Chip` whose `statusColor` dot identifies an item (a project, a customer,
  a category) rather than its state. `statusColor` is equally valid for a
  fixed status, but never mix the two in one group of chips.
- **Doesn't apply to**: any `Badge` whose colour carries real meaning —
  status (`Active`/`Draft`/`Error`), the success/danger/attention tones
  used elsewhere in this file (KPI deltas, change-pills, "Nice job!"/"Room
  for improvement") — those stay semantic and never get randomized, though
  they still render with the same soft `--sk-color-label-*` look.
- `Thumbnail.Root`'s `color` prop (`ThumbnailColor`, aliased to
  `BadgeColor` for the shared name set — see its `.meta.ts`) is a fill
  only; it never substitutes for an accessible name (`aria-label` is still
  required). On an *entity-identity* tile (this section) it never implies
  status — a person/customer's colour is pseudo-random and means nothing
  beyond "this entity." A deliberately status-coded tile is a real,
  separate, equally legitimate convention — see §13a immediately below —
  not a violation of this rule, as long as the two are never mixed on one
  tile or in one list.
- `Badge` and `Chip` are always `align-self: flex-start` / `flex: none` in
  their own CSS — a small label must never stretch to fill a flex parent
  (e.g. a `column` stat card) just because that parent didn't set an
  explicit `align`. Don't rely on every caller remembering `align="start"`.
- Reference: `visual-references/reference-dashboard`,
  `-popover`, `-modal` and `-drawer-edge`'s people/customer `Thumbnail`s,
  and any plain category `Badge` tag, use this rule.

## 13a. Colour — status tiles (a second, distinct `Thumbnail` convention)

A real product need, confirmed directly: a list of items with a visible
*state* (a request's Sent/In progress/Completed, a job's queued/running/done)
sometimes reads better as a colour-coded `Thumbnail` tile + icon per row than
as a `Badge` (§6's List recipe already allows a status `Icon` next to muted
subtitle text, but a bigger, more scannable colour tile is a legitimate,
different choice for a status-first list). This is **not** the same
convention as §13's entity-identity colour, and the two must never be mixed:

| | §13 Entity identity | §13a Status tile |
| --- | --- | --- |
| What the colour means | "this person/customer" — arbitrary, no meaning | "this item is in state X" — a real signal |
| How it's picked | pseudo-random per entity, hashed from name/id | **fixed** per state, same colour every time that state appears |
| Shape | `square` (brand/template) or `circle` (person) | **`square` only** — never `circle`, which this file reserves for a real person avatar; a status tile that looks like an avatar reads as "this is a person," which is wrong |
| Icon | none, or the entity's initials | **always paired with a state-matching icon** in the fallback — colour alone isn't enough to read state |
| Stability rule | stable per entity across a session | stable per *state* across the whole product — the same state always gets the same colour+icon everywhere it appears |

A starting icon vocabulary for common states (extend deliberately, don't
improvise a new icon per screen — a wrong metaphor, e.g. a reload/refresh
icon for "in progress," reads as "retry this," not "this is waiting"):

| State | Colour | Icon |
| --- | --- | --- |
| Sent / queued / not started | `gray` | `SendDiagonal` |
| In progress / waiting | `yellow` | `Hourglass` (not `Refresh`/`RefreshDouble` — those mean "retry," not "waiting") |
| Completed / done | `green` | `Check` |
| Error / failed | `red` | `WarningTriangle` or `Xmark` |

Pick your own product's exact mapping once (it doesn't have to be these
literal states), write it down somewhere every session building on this
list can find it, and then never deviate — the whole value of this
convention is that the same colour+icon always means the same thing, unlike
§13's pseudo-random identity colours which carry no fixed meaning at all.

Reference: `visual-references/reference-status-list` builds exactly this
pattern (`helpers.status_tile()`) — check it before inventing a status-tile
composition from this prose alone, per the directive at the top of this
file.

## 14. Fitting content inside a fixed-width container

A Modal, Drawer and Popover popup are all fixed-width (`Modal.Popup` is
`min(100vw - 36px, 480px)`; Drawer/Popover similar). A row of text, buttons
or a table column that was sized without checking what that leaves for its
siblings will overflow quietly — clipped text, a pill cut off at the edge —
rather than visibly break the layout, so it's easy to miss until a real
screenshot shows it.

- **A name/title in a list row must truncate, never wrap.** `helpers.list_row()`
  (§6) gives its title column `overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap` by default, and its `actions` column `flexShrink: 0`
  so the action buttons never get squeezed into wrapping first. A composite
  title (e.g. a name + a muted timestamp on one line, as in the "Your team"
  panel) needs the same treatment applied by hand to its own text node, plus
  `flexShrink: 0` on the sibling pieces that must stay fully visible (the
  timestamp), so only the name itself shrinks to an ellipsis.
- **A row of action buttons should wrap, not clip.** Give the row a small
  gap and `flexWrap: "wrap"` rather than `gap: "0"` with no wrap — a second
  line reads fine; a button cut off mid-word doesn't.
- **A table's last column needs a real measured width**, not a guess.
  `Badge`'s tag variant is `flex: none` (§13) — it won't shrink to fit a
  column that was sized for plain text. Check (or just measure in the
  browser) that the column's declared width in `table_header()` is wide
  enough for the actual pill/content in that column, with its own wrapper
  (`flexShrink: 0`, matching width) rather than relying on the bare node's
  intrinsic size.
- **`Tabs.List` hugs its own labels by default** — correct for tabs that
  sit inline with other content (a page/modal heading row). For tabs acting
  as a filter/segmented control that should span a Drawer/Modal/Popover
  body or a page's content width, pass `fullWidth` on `Tabs.List` (and give
  the wrapping `Tabs.Root` `style={{ width: "100%" }}`) so the strip
  stretches and each tab shares the row equally — don't do this for two
  independent tab groups sitting side by side in one row (e.g. the floating
  Drawer's "Slowest/Fastest/Customer" + "All/Active/Completed" filters),
  which should each keep hugging their own content.
- **`Dropzone` and `Dropzone.FileItem` are both already full-width rows**
  (`width: 100%` / block-level) — the composition bug is reaching for a
  `flexWrap: "wrap"` row to lay them out as a tile grid, which makes each
  one shrink to its own content width instead. Stack them in a plain
  `column` so they read as one list, matching width throughout.
- **The header never varies per page, so neither should content width** (§1
  already says this: `672px` "regardless of how wide the canvas itself is").
  `helpers.header()` takes no width param — it's one shared, identical
  component (§11: "Reuses the page Header unchanged"). Settings' two-column
  shell fits its left-nav + form inside the same `672px` `canvas()` every
  other page uses; it doesn't get a wider canvas of its own just because a
  two-column layout is tighter. If a page's content genuinely can't fit
  `672px`, that's a reason to revisit the content (narrow a column, drop a
  field to a second row) — never to widen the header to match a one-off
  page.
- **Sizing `Search` to match that column: style the wrapper, not the
  input.** This bullet describes `visual-references/scripts/helpers.py`'s
  own `header()`/`canvas()` builders, which replicate the Header/Canvas
  look in Python rather than rendering the real `TopBar`/`Canvas` React
  components — so they have to do this arithmetic by hand. The real
  components don't: `TopBar.Center` centers and caps itself to
  `--sk-layout-content-max-width` automatically (§4), so in actual product
  code just give `Search` `style={{ width: "100%" }}` and move on. The rest
  of this bullet still applies as-is to `helpers.py`. `Search`'s (and
  `TextField`'s) `style`/other DOM props land on
  the inner `<input>` via `useRender` — never on the outer box that actually
  draws the border/background/icon padding a reader sees as "the search
  field." Giving the input itself `width: 672` doesn't make that visible box
  672px — it makes the box `672px + icon + gap + padding` wider than the
  content column it's supposed to match. Instead, wrap the `Search` node in
  a `column` Stack set to `width: 672` and nothing else — the box has no
  width of its own, so it stretches to fill that column via the default
  cross-axis stretch (exactly how `canvas()`'s own content column makes its
  children full-width), and comes out exactly `672px` with no pixel math.
  That fix only works if the header's middle slot actually *has* `672px` to
  give it, though — check the arithmetic: `helpers.header()`'s side clusters
  (logo, avatar) are a fixed width specifically so the middle search slot is
  symmetric and frame-centered, but if `2 × side-width + gaps + padding +
  672` exceeds the frame width, a `maxWidth: "100%"` safety cap (there to
  prevent overflow on a narrow viewport) silently shrinks the search box
  below `672px` — still centered, so the mismatch is easy to miss in a quick
  look, but its edges end up inset further than the content column's. The
  side clusters have no pinned width of their own (§4 caps the center slot —
  and so `Search` — at `672px`, nothing for the side slots), so narrow them,
  not the search.
- Reference: `visual-references/reference-drawer-edge`'s "Your team" panel,
  `-modal-checklist`'s action toolbar, `-popover`'s filter tabs,
  `-drawer-floating`'s "Speeding up phases" table, `-content`'s attachments
  list + Dropzone, and `-settings`'s now-standard `672px` canvas all
  demonstrate this section.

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
