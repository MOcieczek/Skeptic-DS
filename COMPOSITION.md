# Composition — how components assemble into organisms

`README.md`'s table documents standalone components. This file documents the
rules for putting them *together* — the patterns Figma's `Organisms` canvas
(`Header`, `Content`, `Modal, Popover`, `Drawer`) encodes but that don't show
up in any single component's props. Read this before assembling a page-level
surface (a settings panel, a share dialog, an app header), not just before
using one control.

Source: Figma file `AJPzuCmMMjpqcGoeAmmqyT` ("Archive"), canvas
`Components` (node `1:21543`), frames `Organisms / Header` (`1:22699`),
`Organisms / Content. Edit mode` / `. View mode` (`1:23100` / `1:23163`),
`Organisms / Modal, Popover` (`1:23323`), `Organisms / Drawer` (`1:3494`).

## 1. Choosing an overlay primitive

Four components can put content "above" the page. Pick by two questions —
does it block the rest of the page, and is it anchored to a trigger or
centered:

| | Blocks the page (backdrop) | Doesn't block the page |
| --- | --- | --- |
| **Centered / full-height** | `Modal` (centered task) · `Drawer` (edge-anchored, multi-section) | — |
| **Anchored to a trigger** | — | `Popover` (picker, list, assign) · `Tooltip` (single-line hint, no interactive content) |

- **`Modal`** — a focused, short task: share, confirm, a single form. Figma's
  Modal variants (`Share`, `Overview-Tasks`, `My tasks`, `Choose type`) are
  all single-purpose and centered.
- **`Drawer`** — the same "blocks the page" weight as Modal, but for content
  with *more than one labelled section or a tab strip* — Figma's Drawer
  organism is a full settings surface (Header → Tabs → stacked sections),
  not a single task. If you're reaching for a Modal and it's grown tabs,
  switch to Drawer instead of widening the Modal.
- **`Popover`** — anchored, non-blocking, dismisses on outside click: the
  `Assign`/`Due date`/`Color picker` variants. No backdrop, no page dimming.
- **`Tooltip`** — anchored, non-blocking, hover-triggered, text only. Already
  in the system; unchanged by this pass.

Don't nest one overlay type inside another's popup (a Popover inside a
Modal's content is fine as *content*, but don't open a second Modal from
inside a Modal, or a Drawer from inside a Drawer).

## 2. Elevation & layering

Every floating surface in the system now shares one elevation token and a
three-tier z-index scale — this was a real gap closed by this pass (`Select`
and the new components were on three different, inconsistent shadows before):

| Token | Used by |
| --- | --- |
| `--sk-shadow-level-3` | `Select.Popup`, `Modal.Popup`, `Popover.Popup`, `Drawer.Popup` — every floating/overlay surface |
| `--sk-z-index-popover` (50) | `Tooltip`, `Select`, `Popover` — anchored, non-blocking |
| `--sk-z-index-modal` (55) | `Modal`, `Drawer` — page-blocking, above any popover left open on the page behind them |
| `--sk-z-index-toast` (60) | `Toast` — always on top, including over an open Modal/Drawer, so a save-confirmation toast is never hidden |

Corner radius scales with how "full-bleed" the surface is, per
`packages/tokens/RULES.md`'s radius table — confirmed against the Organism
frames themselves (Figma's `Modal` **and** `Popover` symbols both measured
`16px`/`--sk-radius-xxl`, not the `8px`/`12px` the radius table originally
guessed for smaller popovers — `Select`'s own dropdown stays on `radius-xl`
since it's a smaller, denser control popup, not a panel):

- `--sk-radius-xxl` (16px) — `Modal.Popup`, `Popover.Popup`, `Drawer.Popup`.
- `--sk-radius-xl` (12px) — smaller control popups (`Select.Popup`).

A page-blocking surface (`Modal`, `Drawer`) always pairs with
`--sk-color-backdrop` on a `Backdrop` element rendered *before* the popup
inside the same `Portal` — DOM order, not z-index, keeps the popup above its
own backdrop. A non-blocking surface (`Popover`, `Select`, `Tooltip`) has no
backdrop at all.

## 3. Header

`Organisms / Header` is the app's top bar — not a component in this system
(no current product need for a configurable one), but the layout rule
matters if you build a product header with `Stack` + existing atoms:

- Height `64px`, horizontal page padding `16px` (`--sk-space-6`), content
  top offset `12px`.
- Left cluster: a `40px` thumbnail (`radius-lg`, 8px) + name/subtitle column
  (name: `--sk-typography-body-lg-medium`, `--sk-color-fg`; subtitle:
  `--sk-typography-caption`, `--sk-color-fg-muted`), gap `16px`
  (`--sk-space-6`).
- A status chip next to the name is a full pill (`radius-full`), height
  `32px`, border `--sk-color-border-subtle`, text
  `--sk-typography-subhead`/`--sk-color-fg-muted`.
- Center: a segmented `Tabs`-like control — not Skeptic DS's `Tabs` (that's
  underline-style); this is a pill-track (`background: rgba` hover-tint,
  `radius-full`, `2px` padding/gap) with the active segment lifted on a
  **separate**, much softer shadow (`0 2px 1px rgba(0,0,0,0.07)`) than
  `shadow-level-3` — don't reuse `shadow-level-3` for an active-tab chip,
  it's a different, lighter-weight affordance. No token exists for this yet
  because nothing in the system needs the segmented-tabs variant — add one
  (`--sk-shadow-xs`-adjacent) if a product does.
- Right cluster: secondary `Button`s (`variant="outline"`), a `1px` divider
  (`--sk-color-border-strong`-ish, `32px` tall) between the button group and
  a final primary `Button` (`variant="default"`), gap `8px` throughout.

## 4. Modal — internal layout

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

## 5. Popover — internal layout

`Popover.Popup` is tight — `padding: --sk-space-2` (4px), no imposed gap.
Figma's list-based popovers (`Assign`) nest list items *inside* that tight
padding with their own `radius-lg` (12px — one radius step down from the
popup's own `radius-xxl`/16px) and `padding: --sk-space-5 --sk-space-4`
(12px/8px): a "radius step-down" pattern — a nested interactive row takes
the parent surface's radius minus one step, not its own arbitrary value.
Apply the same step-down inside `Modal`/`Drawer` wherever you nest a
selectable row (list items, cards) inside their `radius-xxl` surface.

## 6. Drawer — internal layout

`Organisms / Drawer` is the richest composition pattern in the file: every
instance (Plan Settings, Template Settings) follows the same three-level
structure inside the sliding panel:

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
  sections and the smaller one within a section — same "relationship, not
  distance" rule as `RULES.md`'s spacing guidance, just applied one level up
  (section-to-section, not field-to-field).
- A section label row ("Your team", "Who can access plans by default") uses
  `--sk-typography-subhead-medium` / `--sk-color-fg`, with the divider
  immediately below it before the section's content starts — don't put the
  divider above the label.
- The whole panel scrolls as one column (`overflow-y: auto` on
  `Drawer.Popup`) — don't give individual sections their own scroll
  containers.

## 7. Content (brief)

`Organisms / Content. Edit mode` / `. View mode` aren't overlays — they're
the editable-content-block pattern used *inside* a page body (an upload
slot, an embedded video, a link card, a form-submission summary). The one
reusable rule: an empty/insertable block gets a dashed
`--sk-color-border-placeholder` outline at `radius-xl` (12px) with
generous internal padding (`--sk-space-8`, 24px) — this is exactly what
`Dropzone` already does, confirming `Dropzone` is the system's
implementation of this pattern. No new component needed here; a future
"Link card" / "Video embed" block would follow `Dropzone`'s same
dashed-outline convention rather than inventing a new one.

## 8. Typography roles used above

All composition rules above resolve to tokens that already exist — no new
typography tokens were needed:

| Role | Token |
| --- | --- |
| Surface title (Modal/Drawer header, Header's plan name) | `--sk-typography-body-lg-medium` |
| Section label (Drawer section heads) | `--sk-typography-subhead-medium` |
| Body / secondary text | `--sk-typography-subhead` |
| Subtitle / caption (Header's "Template name") | `--sk-typography-caption` |
| Placeholder-weight body text (Search) | `--sk-typography-body-lg` |

## For Brand Canvas (or any consuming tool)

This file is prose, not a structured manifest — there's no JSON
composition schema yet, the same way there's no component manifest yet
(`CONTRACT.md` §3, planned for Phase 4). Read it the way you'd read any
design-system usage doc: as the rules an LLM or a human follows when
*assembling* components, on top of what each component's own `.meta.ts`
already states structurally (its `parts`, `props`, `componentTokens`).

Concretely, today:

- **Which overlay to reach for** (§1) and **the elevation/z-index scale**
  (§2) are the two sections worth encoding directly in a product-assembly
  prompt or rule file — they're decision rules, not just description.
- **Per-organism layout** (§§3–7) is reference for *how* to assemble one,
  not a constraint-solver spec; treat it as prose context the same way you'd
  feed a style guide to an LLM doing layout, not as values to validate
  against programmatically.
- If/when programmatic validation of composition (e.g. "flag a Modal with
  more than one Tabs-worth of content") becomes a real need, that's a
  Phase 4+ addition alongside the component manifest in `CONTRACT.md` §3 —
  not scoped now, since nothing in the product needs it yet.

`CONTRACT.md` §6 points here; that's the one line to add to a Canvas
integration's reading list.
