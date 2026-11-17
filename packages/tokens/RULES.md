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
| `shadow-level-1` | resting-but-raised: a card above the page background |
| `shadow-level-2` | a hovering/active surface that doesn't float above other content (e.g. a pressed card) |
| `shadow-level-3` | floating overlays — menus, popovers, dropdown panels, the DatePicker popup |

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
import { Icon, IconButton } from "@skeptic-ds/ui";

<IconButton label="Remove">
  <Icon size="sm"><Trash /></Icon>
</IconButton>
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
