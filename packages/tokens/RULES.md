# Token usage rules

Guidance for *which* step of each scale to reach for. Values live in
`src/core/**`, `src/brand/**`, `semantic/**` — see `CONTRACT.md` for the tier
model. This file only covers tokens added to match the Figma "Archive" design
system; pre-existing tokens (documented in `README.md`'s component table)
aren't repeated here unless a new sibling token changes how they should be
read.

## Spacing — `--sk-space-*`

| Token | Value | Use for |
| --- | --- | --- |
| `space-0`…`space-4` | 0–8px | icon-to-label gaps, tight inline spacing |
| `space-5`…`space-6` | 12–16px | default control padding, form-field gaps |
| `space-7`…`space-8` | 20–24px | section padding, stack gaps between related groups |
| `space-9` (new) | 32px | padding inside a card/panel/dialog |
| `space-10` (new) | 40px | gaps between unrelated sections on a page |
| `space-11` (new) | 80px | page-level gutters, hero/empty-state padding |

Rule of thumb: the larger the visual separation you're signaling, the higher
the step — don't skip from `space-6` straight to `space-10` just because it
"looks right" on one screen; pick the step that matches the *relationship*
between the two things (same group → low step, different section → high
step).

## Radius — `--sk-radius-*`

| Token | Value | Use for |
| --- | --- | --- |
| `radius-sm` | 4px | checkboxes, small chips, inline badges |
| `radius-md` | 6px | inputs, buttons (existing default) |
| `radius-lg` | 8px | cards, popovers, dropdown panels |
| `radius-xl` (new) | 12px | dialogs, larger panels, the Dropzone drop target |
| `radius-xxl` (new) | 16px | full-bleed surfaces (sheet/drawer corners) |
| `radius-xxxl` (new) | 24px | hero/marketing surfaces, large illustrative containers |
| `radius-full` | 9999px | pills, avatars, toggle thumbs, the Toast shell |

Don't jump to `xxl`/`xxxl` for ordinary UI chrome — they read as deliberately
soft/large and are reserved for surfaces that are meant to feel like a
backdrop rather than a control.

## Typography — `--sk-typography-*` / `--sk-letter-spacing-*`

Existing `body`, `body-sm`, `label`, `heading-1`…`heading-4`, `code` are
unchanged. New additions fill gaps the Figma scale has that the old scale
didn't:

| Token | Size/LH/Weight | Use for |
| --- | --- | --- |
| `heading-5` | 14/20, semibold | a sub-heading one step below `heading-4` — card titles, dense list-group headers |
| `heading-6` | 12/18, semibold | the smallest labelled heading — table section headers, overline-style group labels |
| `subhead` / `subhead-medium` | 14/20, normal/medium | secondary UI text that's a step down from `body` but not as quiet as a caption — list-item secondary lines, form helper rows |
| `body-15` / `body-15-medium` | 15/22, normal/medium | paragraph copy that needs slightly tighter leading than `body` (14px) without dropping to caption size — dense content panels |
| `caption` / `caption-medium` | 13/16 and 12/16 | timestamps, metadata, fine print — `caption` for the 13px/-0.04 tracking variant, `caption-medium` for the 12px emphasis variant |
| `body-lg` | 16/24, normal | a larger body style for an instructional/empty-state message that needs more presence than `body` (14px) — currently `Dropzone`'s hint and status text |
| `body-lg-medium` | 16/24, medium | a 16px emphasis label — currently `DatePicker`'s month/year heading |

Every new style also ships a paired `--sk-letter-spacing-<name>` custom
property (the CSS `font` shorthand can't carry tracking). Apply both:

```css
.MyLabel {
  font: var(--sk-typography-heading-5);
  letter-spacing: var(--sk-letter-spacing-heading-5);
}
```

`heading-1`…`heading-4` intentionally keep their current metrics — the
Figma file's own documentation of those four is internally inconsistent
(stale spec-table cells contradicting the actually-applied text styles), so
nothing there was changed to avoid a visual regression on existing
consumers. Revisit in a dedicated pass if pixel parity for those four is
ever required.

`Heading` now accepts `size` 1–6 (previously clamped to 4); `level` still
controls the rendered tag (`h1`…`h6`) independently of visual `size`.

## Elevation — `--sk-shadow-level-{1,2,3}`

Distinct from the existing `shadow-xs/sm/md/lg` (plain black-tint shadows,
still used by Button/Input/Select for their 1px resting shadow). The new
`level-*` tokens are purple-tinted (`rgba(36,30,72,·)`, matching Figma's
"Elevation" section) and describe a *stacking order*, not a size:

| Token | Use for |
| --- | --- |
| `shadow-level-1` | resting-but-raised: a card above the page background. Still no shipped consumer. |
| `shadow-level-2` | a floating, **non-blocking** surface — confirmed by `Drawer`'s `floating` variant (see below); revises this row's earlier placeholder description ("a pressed card"), written before any real surface had adopted it |
| `shadow-level-3` | floating overlays that either block the page or anchor-and-dismiss — menus, popovers, dropdown panels, the DatePicker popup, Modal, the `edge` Drawer variant |

Don't mix `shadow-level-*` with `shadow-xs/sm/md/lg` on the same element —
pick one family per surface type (form controls keep the existing
`xs`/`sm`/`md`/`lg`; new overlay/floating surfaces use `level-*`).

## Color — new semantic tokens

Existing `bg`, `surface`, `fg`, `fg-muted`, `fg-subtle`, `border`,
`border-strong`, `primary*`, `accent*`, `danger*` are unchanged — all
additions below are new roles Figma has that the old palette didn't cover.

**Status triads** (success / attention, `danger` already existed and keeps
covering "critical"):

- `fg-success`, `surface-success`, `border-success`
- `fg-attention`, `surface-attention`, `border-attention`
- `surface-danger`, `border-danger` (pairs with the existing `fg`→use
  `danger` for critical text, unchanged)

Use the `fg-*` token for icon/text, `surface-*` for the tinted background of
a banner/badge/input in that state, and `border-*` for that state's outline —
don't mix tokens across states (e.g. don't pair `surface-success` with
`border-attention`).

**Neutral additions:**

- `bg-subtle` — a background one step off the page's base `bg` (e.g. a
  sidebar against the main canvas)
- `surface-subtle` — a surface one step off the base `surface` (disabled
  field backgrounds, secondary cards)
- `surface-emphasis` — a more prominent neutral fill than `surface-subtle`
  (selected-but-not-primary states, active list rows)
- `border-subtle` — a near-invisible hairline divider, lighter than `border`
- `border-emphasis` — a strong, high-contrast border for form controls that
  need to stand out (not currently wired into existing Input/Select/etc.,
  which keep their current `fg-subtle` border — available for new
  components and a future pass)
- `fg-disabled` — disabled text/icon color, distinct from `fg-subtle`
  (placeholder text) and `fg-muted` (secondary text)
- `fg-inverse` / `fg-inverse-muted` — text color for use on a dark/colored
  fill (e.g. inside a filled badge or a colored banner), primary and
  secondary weight respectively

All of the above are defined for both `light` and `dark` mode. The dark-mode
values aren't from Figma (the source file is light-mode only) — they're
derived to follow this codebase's existing dark-mode conventions (status
tints reuse the same dark literals as the `label` tag colors; alpha-based
neutrals flip black↔white).

**Fixed (theme-invariant) pair:**

- `surface-contrast` / `fg-on-contrast` — a dark fill (`#222222`) + white
  text pairing that does **not** flip between light and dark app theme,
  unlike `fg-inverse` above. Use it for chrome that must read the same
  regardless of the surrounding page — currently just `Toast`'s pill.
  Don't reach for this pair for anything that should adapt to the app's
  theme; use `fg-inverse`/`primary` for that.

**Dashed/placeholder border pair (new):**

- `border-placeholder` / `border-placeholder-hover` — the idle and
  hover/active outline of an empty "drop something here" target (currently
  `Dropzone`). Distinct from `border`/`border-strong` (solid structural
  borders on inputs/cards): these are alpha-based so they read correctly
  as a dashed outline over any surface, and flip black↔white between
  light/dark mode like `border-emphasis` does.

`Dropzone`'s error state reuses the existing `danger`/`surface-danger`/
`border-danger` triad rather than a second, near-duplicate red — Figma's
error red (`#d3153e`) is close enough in role (and close enough visually)
to the system's existing danger color that a second token would just
fragment the palette. Its "uploaded/uploading" file-row reuses
`surface-subtle` for the thumbnail chip and `caption`/`subhead-medium`
for text — no new tokens needed there.

**Button shape/size correction (matched against Figma's own Button spec page):**
Figma's Button is a true pill (`border-radius` ≥ half the button's height — 48px on a
48px-tall button, 64px on a 48×48 icon button) in exactly two sizes: 48px tall
(16px/Medium) and 40px tall (14px/Medium). The implementation previously used
`radius-md` (6px, a mildly-rounded rect) and a 28/32/38px size scale that matched
neither Figma size. Fixed: `Button`/`IconButton` now use `radius-full` at every size,
and `md`/`lg` are now 40px/48px (matching Figma exactly); `sm` (28px) is kept as-is —
Figma's spec page doesn't show a small size, and it's a reasonable compact option to
keep. The `+Icon`/`+Disclosure`/icon-only compositions Figma calls out were already
possible via children composition (`Icon` as a child, or `IconButton`); no prop
changes were needed there, just example coverage.

**Filled-style text fields (matched against Figma's TextField/TextArea spec pages):**
Figma's fields are filled, not outlined: `surface-subtle` background at rest with no
visible border, `accent` on hover, flipping to `surface` (white) + `border-emphasis`
only on focus or in an error state (`danger` border, still on `surface`). `Input`,
`Field`'s inline `.Input`, and `Textarea` were previously always-white with an
always-visible `border-strong` outline — restyled to the filled pattern above, reusing
existing tokens throughout (no new ones needed; `surface-subtle` is `#f5f5f5` against
Figma's `#f8f8f8` — close enough to reuse rather than add a near-duplicate). Radius
moved from `radius-md` (6px) to `radius-lg` (8px) to match Figma's measured value.

`Field.Label` gained two new sibling parts for the "label + info icon + Optional"
row Figma's fields show: `Field.LabelText` (wraps the label text + an inline icon so
they stay together on the label's left) and `Field.Optional` (the muted, right-aligned
"Optional" marker) — `Field.Label`'s own CSS is now `justify-content: space-between`
so the two sit on one row. Both are opt-in; a plain `<Field.Label>Email</Field.Label>`
is unaffected.

**New components — `TextField` and `RichTextarea`:**
Figma's TextField/TextArea spec pages show a molecule that plain `Input`/`Textarea` +
`Field.*` can't express: a leading icon, a trailing clear button, an info-icon tooltip,
and (for TextArea) a formatting toolbar. Rather than restructure `Input`/`Textarea`
themselves (which would turn their root DOM node from the bare control into a wrapper
div — a breaking change for every existing consumer), these shipped as new,
self-contained molecules alongside them, following the same plain-element pattern as
`Dropzone`/`DatePicker`: `TextField` (label/optional/info-tooltip/leading
icon/trailing clear button/helper/error) and `RichTextarea` (the same label row, plus
a presentational formatting toolbar — it reports which button was pressed via
`onToolbarAction` but does not implement rich-text editing itself; that's an app
concern, same as `Toast` not implementing notification scheduling). Use plain
`Input`/`Textarea` + `Field.*` when none of that is needed.

**`IconButton` merged into `Button` (`icon` + `label` props):** the two
components were already the same element under the hood — `IconButton` was
a thin wrapper that forced square sizing and a required `label`. Rather
than keep two exports with duplicated variant/size types, `icon`/`label`
are now props on `Button` itself: `icon: true` applies the square sizing
(reusing `IconButton`'s per-size widths, now under `.Button[data-icon]`)
and defaults `variant` to `"ghost"` (matching `IconButton`'s old default)
unless overridden; `label` is required (and becomes `aria-label`) exactly
when `icon` is true, enforced by a discriminated union on `ButtonProps`.
`data-slot` stays `"button"` in both modes — `data-icon` is the boolean
flag, following the same presence-attribute pattern as `data-disabled`.
Every internal consumer (`TextField`'s clear button, `RichTextarea`'s
toolbar, `DatePicker`'s month nav, `Dropzone`'s remove button) was updated
to `<Button icon label="…">`.

`DatePicker`'s selected-day fill reuses the existing `primary`/`primary-fg`
pair (Figma's literal was pure black, but that's exactly the role `primary`
already plays — a high-contrast filled control — and reusing it means the
selected day correctly flips for dark mode for free). Its day-hover fill
reuses `accent` (the same token Button's ghost/ghost-like hover states use)
and out-of-month/disabled days reuse `fg-disabled`.

## Z-index — `--sk-z-index-*`

- `z-index-popover` (50) — existing, used by Select/Tooltip-style floating
  panels.
- `z-index-toast` (60, new) — above popovers, since a toast notification
  should float above any open menu/popover/dialog chrome.

## Motion — `--sk-motion-duration-*`

- `duration-fast` (120ms) — existing, hover/focus state transitions.
- `duration-moderate` (240ms, new) — enter/exit transitions for a surface
  that animates into view (currently `Toast`'s slide/fade).

## Icons — `iconoir-react`

[Iconoir](https://iconoir.com) is the system's icon set, via its
`iconoir-react` package (already a dependency of `@skeptic-ds/ui`; add it to
a product app's own `package.json` too if that app imports icons directly —
pnpm won't resolve it as a phantom dependency through the workspace).

```tsx
import { Trash } from "iconoir-react";
import { Button, Icon } from "@skeptic-ds/ui";

<Button icon label="Remove">
  <Icon size="sm"><Trash /></Icon>
</Button>
```

- Always size through `Icon`'s `size` prop, never through the icon's own
  `width`/`height`/`fontSize` — `Icon`'s CSS forces any child `<svg>` to
  `100%`, so Iconoir's default `1.5em` sizing is overridden automatically.
- Don't pass `color`/`stroke` to the icon — it inherits `currentColor` from
  `Icon`, which inherits from whatever text color surrounds it.
- Reach for a `*Solid` variant (e.g. `PlusCircleSolid`, used by `Dropzone`'s
  upload glyph) only when the design calls for a filled icon; default to
  the regular (outlined) variant otherwise. A solid variant's "hole" shapes
  (like the plus in `PlusCircleSolid`) are cut with `fill-rule: evenodd`,
  not a second hardcoded color, so they stay theme-correct — don't recreate
  that two-tone effect by hardcoding a literal white/black path.
- Never hand-draw a one-off inline SVG for something Iconoir already has —
  this replaced every ad-hoc glyph component that existed before it
  (`DatePicker`'s chevrons, `Dropzone`'s add/file/trash icons, the
  sandbox's close/caret/check/info icons).

## New atoms — `Chip`, `Tabs`, `Search`

Added to close the gap between this package and Figma's "Atoms" page
(`Chips`, `Controls` → `Tabs`/`Fitted tabs`, and `Search` frames). All three
map entirely onto existing tokens — no new primitives or semantics were
needed:

- **`Chip`**: Figma's three states (default/hover/selected) use
  `rgba(0,0,0,0.1)` border and `rgba(0,0,0,0.05)` fill. `rgba(0,0,0,0.1)` is
  an exact match for `border-subtle`; `rgba(0,0,0,0.05)` has no primitive of
  its own, but it's close enough in weight to the existing `accent` token
  (`gray.100`, used for `Input`'s hover fill) to reuse rather than add a new
  5%-alpha step — so `Chip`'s hover/selected fill is `accent`, not a new
  token. Radius 48px → `radius-full` (same reasoning as `Button`: any value
  ≥ half the control's height is fully rounded).
- **`Tabs`**: the segmented-pill container's `rgba(0,0,0,0.05)` fill is
  `accent` for the same reason as `Chip`. The active tab's drop shadow
  (`0px 2px 1px rgba(0,0,0,0.07)`) doesn't match any shadow token exactly,
  but it's the same "barely-there" role as `shadow-xs` (already used for
  `Button`'s resting shadow), so it reuses that instead of adding a new,
  near-duplicate shadow step.
- **`Search`**: adapted deliberately, not pixel-copied. Figma's `Search`
  atom is borderless until focused (correct for its one in-header use
  case), but that's a one-off treatment, not this system's input language.
  `Search` instead reuses `Input`/`TextField`'s established filled-box
  pattern (`surface-subtle` rest → `accent` hover → `surface` +
  `border-emphasis` + `shadow-md` focus) so it looks consistent sitting next
  to any other field in the system. The full "search-with-results-dropdown"
  pattern shown in Figma (grouped results, avatars, a "no results" state)
  is a product-specific organism, not an atom — it isn't built here; compose
  it in product code from `Search` plus your own results list when a real
  product need calls for it.

## Styling sync — `Checkbox`, `Radio`, `Switch`

Checked against Figma's `Atoms / Controls` master components
(`Controls / Checkbox`, `Controls / Rounded Checkbox`, `Controls / Radio`,
`Controls / Switch`), which turned out to differ from what was already
built in several ways, not just size:

- **Size**: all three were built at 24px (`space-6`); Figma uses 20px
  (`space-7`) for `Checkbox`/`Radio`, and a 32×20px (`space-9`×`space-7`)
  track for `Switch` (was 36×24px).
- **Rest-state border**: `rgba(0,0,0,0.2)` — an exact match for the
  existing `fg-disabled` token — not `border-strong` as before.
- **Checked fill**: `#222222`, an exact match for the existing
  `surface-contrast` token (already used by `DatePicker`'s selected day),
  not `fg`. The checkmark/dot color on top of it is `fg-on-contrast`
  (white), not `fg`.
- **`Switch`'s track was rebuilt as filled, not bordered**: Figma's rest
  state fills the whole 32×20 track with `fg-disabled`
  (`rgba(0,0,0,0.2)`), it doesn't show a white track with a border. The
  thumb is always `fg-on-contrast` (white) in both states — only the track
  color and the thumb's position change.
- **`Radio`'s checked state was wrong, not just mis-sized**: Figma's
  selected radio fills the *entire* 20px circle with `surface-contrast`
  and shows a small `fg-on-contrast` dot (8px, `space-4`) in the middle —
  not a white circle with a colored border and a small colored dot, which
  is what was built originally.
- **`Checkbox` gained a `shape` prop** (`"square"` default, `"circle"`) to
  also cover Figma's separate `Controls / Rounded Checkbox` master
  component, which is visually identical to `Checkbox` except for
  `border-radius: full` instead of `radius-md` — not worth a second
  component for one radius difference.

All of the above map onto existing tokens; no new primitives or semantics
were added.

## Styling sync — `Select`

Figma's "Dropdown" atom turned out to be the same filled-field molecule as
`Input`/`TextField`/`Search` (same `surface-subtle` → `accent` →
`surface`+`border-emphasis` box, same label/helper-text row), just with a
trailing chevron instead of a leading icon — not the compact, always-bordered
control that was built originally (32px tall, white background, visible
border at rest). `Select.Trigger` was rebuilt to match that same box
language, for the same consistency reason `Search` was.

The popup (`Select.Popup`) uses `radius-xl` (12px) with `radius-lg` (8px,
`xl` minus the popup's own `space-2` padding — the usual concentric-radius
relationship) for `Select.Item`, and highlighted items use `surface-subtle`
(an exact match for Figma's `#f8f8f8`), not `accent-hover`.

`Select.Item`'s layout also changed from a grid with a leading indicator
column to a flex row with a trailing one — Figma's check mark sits after
the label, not before it. `Select.ItemText` must come before
`Select.ItemIndicator` in JSX now (documented in `Select.meta.ts`).

`Select.examples.tsx` also had two leftover hand-drawn SVGs
(`CaretUpDownIcon`, `CheckIcon`) that predated the Iconoir adoption pass —
replaced with `iconoir-react`'s `NavArrowDown`/`Check`, matching every other
component.

## Styling sync — Badge tag colors

Figma's tag reference ("tags" frame, `Organisms / Drawer`) shows four tag
hues — Green, Red, Yellow, Grey — each in three intensities (soft, soft
with a darker border, solid). Skeptic DS's `tag` variant only has one
intensity per color, so each color here maps to Figma's *lightest* tier
(background + border), with the text color reused from whichever existing
semantic `fg`/`palette` token already matches that tier's intent most
closely (see below) rather than introducing a near-duplicate shade.

- `label.red.fg` and `label.green.fg` now reference `{palette.danger}` /
  `{palette.success}` instead of hardcoded hex — same visual intent
  (red/green now reuse the one danger/success red-green already defined
  elsewhere in the system), and `green.fg` moves from `#15803d` to the
  exact `#16a34a` success token, matching Figma's own mid-tier green text.
- Added `label.yellow` (new: Figma has no DS equivalent for this color).
  `bg` is a new primitive (`#fefce8`, Figma's literal tier-1 yellow) since
  no existing token serves that pale-yellow role; `fg` reuses the existing
  `{palette.attention}` token rather than adding a new amber shade.
- Figma's tags all carry a border matching the tag's hue. Badge's base
  rule already had `border: 1px solid transparent` (unused); the tag
  variant now sets `border-color` per color, reusing the existing
  `border-danger` / `border-success` / `border-attention` tokens — all
  three are exact hex matches to Figma's tier-1 borders. `gray`/`blue`/
  `purple` have no Figma-defined tag of that hue, so they fall back to
  `border-subtle` for visual consistency with the bordered colors.
- `blue` and `purple` are kept as-is (no Figma reference found for them in
  this pass) — additive extras beyond Figma's set, not a conflict with it.

## Styling sync — Toast, Tooltip

`Toast` already matched Figma exactly before this pass — `surface-contrast`
background, `fg-on-contrast` text, `radius-full`, `shadow-overlay`, and
every spacing value (`space-10` height, `space-6` padding, `space-9`/
`space-4` gaps) are all exact-value token matches to Figma's "Toast" atom.
No changes made.

`Tooltip`'s popup was using the wrong dark fill (`gray-900` = `#18181b`,
not Figma's `#222222`) instead of `surface-contrast` (the same fill Toast/
Checkbox/Radio/Switch already use for this exact role) — fixed. Also
fixed: radius (`radius-sm`/4px → `radius-lg`/8px, matching Figma's
one-line tooltip), vertical padding (`space-2`/4px → `space-3`/6px,
horizontal was already `space-4`/8px and correct), text color (raw
`color-white` → semantic `fg-on-contrast`), and weight (`medium` → `normal`,
matching Figma's one-line tooltip text, which is Regular not Medium).

Figma's "Tooltip" atom also has three richer variants (header+description,
a "with days" chip-and-chevron row, a multi-line email list) that the
current `Tooltip` component — a plain single-string Base UI wrapper — does
not support. Not built: these are composite content patterns, not a
plain-tooltip style variant, and out of scope for a styling-values sync;
flagging here in case a future product need calls for a richer
Tooltip/Popover variant.

No exact-match shadow token exists for Figma's tooltip shadow (two
`rgba(0,0,0,0.06)` layers, 2px/6px and 6px/20px) — every existing shadow
token (`shadow-sm` through `shadow-lg`, `level-1..3`, `overlay`) differs in
blur/spread/color enough that none is a clean match. Left `shadow-md` in
place (already in use, visually close) rather than add a near-duplicate
shadow token for a barely-perceptible difference.

## Styling sync — DatePicker, Dropzone

`DatePicker` was already a near-exact match against Figma's "Date Picker"
atom: day cell size/radius (`space-9`/`radius-full`), the outside-month
color (`fg-disabled` — already an exact match to Figma's
`rgba(0,0,0,0.2)`), and the selected-day fill (`primary`/`primary-fg`,
`#18181b` vs Figma's literal `#000000` — near enough not to chase) all
check out. Figma renders the weekday header and nav chevrons as
`rgba(0,0,0,0.6)` / `rgba(0,0,0,0.4)` (exact matches to the existing
`border-emphasis` / `border-placeholder-hover` alpha tokens), while the DS
uses the opaque `fg-muted` / `fg-subtle` grays for that same role — close
in luminance, not exact. Left as-is: swapping only DatePicker to the
alpha-based border tokens for text would make it the odd one out against
every other component's use of `fg-muted`/`fg-subtle` for secondary/
tertiary text, which is a bigger consistency cost than the small color
delta it would fix. No code changes to DatePicker.

`Dropzone`'s main drop box (`.Box`) already matched Figma's "Upload" atom
almost exactly (`border-placeholder` background, dashed `rgba(0,0,0,0.2)`
border, hint/description font sizes and line-heights, `space-5`/`space-2`
gaps all exact). Two real mismatches fixed:
- Vertical padding was `space-9` (32px); Figma's "Upload" atom uses 20px,
  an exact match for `space-7` — fixed.
- `.FileItem`'s filename (`.Name`) was colored `fg` (near-black `#18181b`),
  but Figma's file-name caption is `rgba(0,0,0,0.6)` — a visibly lighter
  weight, matching the DS's own `fg-muted` role used for every other
  secondary label in this same component. Fixed `fg` → `fg-muted`
  (reusing the existing muted-text role rather than chasing the literal
  alpha value, for the same consistency reason DatePicker's grays were
  left alone).

Also fixed at the token level (affects every future consumer, not just
Dropzone): the semantic **`caption`**/**`caption-medium`** typography
tokens had the wrong `fontSize` (`caption` used `fontSize.sm` = 13px
instead of `fontSize.xs` = 12px) and the wrong `lineHeight` (both used
`tight`/`normal` instead of `snug` = 1.3333, which is the only ratio that
resolves to Figma's literal 16px at a 12px font size). Figma's "Caption"
text style is 12px/16px for both Regular and Medium weight (confirmed via
the Tooltip and Dropzone atoms) — `caption` now reads
`fontSize.xs`/`fontWeight.normal`/`lineHeight.snug`, `caption-medium`
`fontSize.xs`/`fontWeight.medium`/`lineHeight.snug`. Only
`Dropzone.module.css`'s `.Name` referenced `typography-caption` before
this fix, and nothing yet references `typography-caption-medium`, so this
was a safe, contained correction with no other visual side effects.

## Styling sync — Heading scale

Figma has a dedicated Typography foundations frame (`Section` node, under
the "Components" canvas) spelling out the full type scale in px, which is
a stronger source than inferring sizes from individual component
snippets: Heading 1 = 32/40, Heading 2 = 24/32, Heading 3 = 18/24,
Body = 16/24, Subhead = 14/20, Caption = 12/16 (Regular and Medium share
the same size/line-height per step). This confirms the `caption` fix above
independently, and also caught the following in `heading-1`/`heading-2`/
`heading-3`:

- `heading-1` used `fontSize.xxxl` (30px); Figma wants 32px, an exact
  match for the existing `fontSize.32` token (already defined, just
  unused by any heading step) — fixed. `lineHeight.tight` (1.25 × 32 = 40)
  was already exactly right.
- `heading-2`'s `fontSize.xxl` (24px) was already correct, but its
  `lineHeight.tight` (1.25 × 24 = 30) should be `lineHeight.snug`
  (1.3333 × 24 = 32, Figma's exact value) — fixed.
- `heading-3` used `fontSize.xl` (20px); Figma wants 18px, which sits in
  a genuine gap in the scale (`lg`=16, `xl`=20, nothing at 18) — added a
  new core token `fontSize.18` (`1.125rem`, same one-off-literal naming
  as the existing `fontSize.15`/`fontSize.32`) and switched `heading-3` to
  it, with `lineHeight.snug` (1.3333 × 18 = 24, exact).

`heading-4`/`5`/`6` have no counterpart in Figma's foundations frame (it
only defines Heading 1–3) — left untouched, they're DS-specific scale
extensions beyond Figma's defined set.

The same foundations frame's color legend also independently confirms
several mappings already used elsewhere in this sync pass: `#222222` for
titles (→ `surface-contrast`), `rgba(0,0,0,0.6)` "Secondary text"
(→ roughly `fg-muted`), `rgba(0,0,0,0.2)` "Disabled text" (→ `fg-disabled`,
exact), `rgba(0,0,0,0.1)` "Borders, dividers" (→ `border-subtle`, exact),
`#F8F8F8` "Backgrounds" (→ `surface-subtle`, exact), and `rgba(0,0,0,0.05)`
"Hovers" (→ `accent`'s `gray.100`/`#f4f4f5`, close enough not to change —
a 5%-black overlay and `#f4f4f5` differ by only ~2 of 255 luminance
units). No further token changes made from this legend; it validates
decisions already made above rather than raising new ones.

## `DropzoneFileItem` merged into `Dropzone.FileItem`

Same API-shape reasoning as the `Button`/`IconButton` merge above:
`DropzoneFileItem` was already defined in `Dropzone.tsx` right alongside
`Dropzone` and only makes sense paired with it (it lists the files a
`Dropzone` collected), so it's now a static property —
`Object.assign(DropzoneRoot, { FileItem: DropzoneFileItem })` — rather
than a second top-level export, matching the `Thing.Part` compound
pattern already used by `Select`/`Tabs`/`Toast`/`Field`. `Dropzone` itself
is still called directly (`<Dropzone label="…" />`), since unlike those
compound components it has one obvious "root" usage. No visual or
behavioral change — `DropzoneFileItemProps` keeps its name as a flat type
export, same as `ToastCloseProps` etc. do for Toast's parts.

## New overlay components: `Modal`, `Popover`, `Drawer`

Added from researching Figma's `Organisms / Header`, `Organisms / Modal,
Popover` and `Organisms / Drawer` frames (see `COMPOSITION.md` for the full
write-up). Two token gaps surfaced and were closed rather than worked
around:

1. **`--sk-shadow-level-3` was documented but never used.** This file
   already named it as the token for "floating overlays — menus, popovers,
   dropdown panels" when the `level-*` family was added, but `Select.Popup`
   shipped on `--sk-shadow-md` instead and no component ever adopted
   `level-3`. Fixed `Select.Popup` to use `--sk-shadow-level-3` (and its
   `.Positioner`'s hardcoded `z-index: 10` to `var(--sk-z-index-popover)` —
   also a token that existed and wasn't used) and built `Modal`/`Popover`/
   `Drawer` on it from the start, so every floating surface in the system
   now shares one elevation token.
2. **Figma's radius table undersold Popover.** The radius table above lists
   `radius-lg` (8px) for "popovers" — written before any popover-style
   organism had been inspected directly. Pulling exact values from the
   `Modal, Popover` frame's own symbols (`get_design_context`, not a guess)
   showed both the `Modal` **and** the anchored `Popover` symbols measure
   `rounded-[16px]` — i.e. `radius-xxl`, the same step the table already
   reserved for "sheet/drawer corners." `Select`'s own dropdown popup is
   left on `radius-xl` (12px) — it's a smaller, denser control popup, not a
   panel, and nothing in the Organism frames said otherwise for it.

New tokens (both additive, no existing value changed):

- `--sk-z-index-modal: 55` (`core/zIndex.json`) — sits between
  `--sk-z-index-popover` (50) and `--sk-z-index-toast` (60): a `Modal`/
  `Drawer` should sit above any `Popover` left open on the page behind it,
  but a `Toast` must still outrank both so a save confirmation is never
  hidden behind an open dialog.
- `--sk-color-backdrop` (semantic, both modes) — `rgba(0,0,0,0.4)` light /
  `rgba(0,0,0,0.6)` dark, reusing the existing `neutralAlpha.400`/`.600`
  core primitives exactly (no new primitive). Figma's isolated component
  crops never showed a backdrop in context, so there was no exact value to
  match; the alpha step and the light/dark asymmetry follow Base UI's own
  reference implementation (scrim opacity roughly doubles in dark mode
  since the page behind it is already dark and needs more contrast to read
  as dimmed), applied through this system's own alpha scale rather than a
  one-off literal.

`Drawer` wraps Base UI's `Dialog`, not Base UI's own `Drawer` primitive —
that primitive adds swipe-to-dismiss gestures and snap points for
mobile-style sheets, which this desktop settings panel doesn't need.
Base UI's own `dialog.md` docs make the same call explicitly: "A panel that
slides in from the edge of the screen and doesn't need gesture support is a
positioned Dialog."

## `Drawer` gained a `floating` variant; general screen composition documented

Prompted by reviewing a second Figma file ("Product-Inspo-2," same project,
different frames: a floating `Drawer`, a `Dashboard`, a standalone `List`,
and `Settings`) for general screen-composition rules, not just organism
internals — see `COMPOSITION.md` §§1, 5, 6 for the Dashboard/List/screen-shell
write-up. One real component gap surfaced along the way: the "Template
Insights" Drawer in that file is rounded on all 4 corners, inset from the
viewport edges, and has **no backdrop** — a different, non-blocking weight
of Drawer than the full-height `edge` variant already built. Added as
`Drawer.Popup`'s new `variant` prop (`"edge"` default, `"floating"`), not a
new component — same compound API, consumer renders `Drawer.Backdrop` (or
not) and passes `Drawer.Root`'s `modal` accordingly. See `COMPOSITION.md` §9
for the full side-by-side spec.

This also gave `--sk-shadow-level-2` its first real consumer: the floating
Drawer's measured shadow (`0 0 1px rgba(0,0,0,.3)` hairline + `0 4px 20px
rgba(0,0,0,.1)` ambient) is structurally identical to `level-2`'s two-layer
hairline+ambient recipe — close enough in shape (if not exact px) to treat
as the intended token, the same way `level-3`'s adoption worked last pass.

Two typography gaps also surfaced, both additive, both composed from
existing `core/type.json` primitives (no new fontSize/fontWeight/lineHeight
values needed):

- **`headline-medium`** (`fontSize.xxl`/24px, `fontWeight.medium`,
  `lineHeight.snug` → 32px, tracking `-0.48px`) — the floating Drawer's own
  title ("Template Insights") and the `edge` Drawer's "Settings" title both
  measure this exact style, distinct from the smaller `body-lg-medium`
  (16px) already used for a Modal/`edge`-Drawer's *internal* header.
- **`heading-3-medium`** (`fontSize.18`, `fontWeight.medium`,
  `lineHeight.snug` → 24px, tracking `0px`) — the Dashboard's section
  headings ("Recent plans," "Knowledge base," "Templates") measure 18px
  medium, not the existing `heading-3`'s 18px **semibold**.
- `heading-3` itself gained a missing `letter-spacing: -0.26px` — a card
  title nested inside the floating Drawer measures 18px semibold at that
  tracking, and `heading-3` had no letter-spacing entry at all before this
  (defaulting to `0`/normal). Purely additive refinement; nothing in
  `packages/ui` consumes `heading-3` yet, so there's no visual-regression
  risk.

**Drawer's header wasn't pinned.** Reported as "content gets hidden with
nothing on screen signaling you can scroll to it" — verified the scroll
mechanism itself already worked (`Drawer.Popup`'s `overflow-y: auto`, bounded
height in both variants), but the whole popup, header row included, scrolled
as one block, so the title/close button could scroll out of view along with
everything else. No component code change (`Drawer.Popup` still imposes no
header structure, same as `Modal`) — fixed in both examples and the sandbox
by pinning the consumer-authored header `Stack` with `position: sticky; top:
0` plus an explicit background (needed since content scrolls underneath a
sticky element) and a bottom border (signals the scroll boundary). See
`COMPOSITION.md` §9 for the pattern and why it's simpler here than it would
be for `Modal` (`Modal.Popup` pads the scroll container directly, which a
sticky header inside it would need to cancel out with `calc()`).

**Open question, not resolved this pass:** the newer file's small
account/org-switcher dropdown menus measure a noticeably *lighter* shadow
(`0 2px 6px` + `0 6px 20px`, both `rgba(0,0,0,0.06)`) than `shadow-level-3`,
which `Select.Popup` was deliberately moved onto last pass based on the
*other* Figma file's `Organisms / Modal, Popover` frame. The two sources
disagree on how heavy a small, dense dropdown's shadow should be —
`level-3` (heavy, 3-layer, matches Modal/Popover) or something closer to
`level-1`/`level-2` (lighter, matches this file's menus). Not changed here
to avoid re-litigating an already-deliberate fix without being asked;
flagging so a future pass (or whoever builds `Menu`) can settle it with a
clear product decision rather than by default.
