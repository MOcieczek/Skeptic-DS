# Skeptic DS

A forkable design system on [Base UI](https://base-ui.com): style and use
internally first, then fork per client, re-theme by editing token files, and
pull upstream fixes with a normal `git merge`.

pnpm workspace monorepo:

```
packages/tokens/   @skeptic-ds/tokens — DTCG JSON tokens -> CSS + manifest
packages/ui/       @skeptic-ds/ui — components, styled via data-slot attrs
apps/sandbox/      the internal project (in client forks: the client product)
```

See [`CLAUDE.md`](./CLAUDE.md) for the full operating rules,
[`CONTRACT.md`](./CONTRACT.md) for the public contract other tools (Brand
Canvas) can rely on, [`USAGE.md`](./USAGE.md) for which component to reach
for and why (Modal vs. Drawer vs. Popover, Switch vs. Checkbox, Badge vs.
Chip, ...), [`COMPOSITION.md`](./COMPOSITION.md) for assembling components
into page-level organisms, and [`RESPONSIVE.md`](./RESPONSIVE.md) for how
components behave as the viewport changes — this is a desktop-first system, but every component must
stay usable (no clipped content, no page-level horizontal scroll) as the
viewport narrows. [`visual-references/`](./visual-references/) has
`COMPOSITION.md`'s organisms built as real, running examples (Dashboard,
Settings, a Drawer, a Modal, ...), viewable in the Design Canvas app —
**check it before composing a new screen**; it's a more reliable starting
point than deriving one from `COMPOSITION.md`'s prose alone.

## Setup

```bash
pnpm install   # also builds tokens once, via postinstall
pnpm dev       # runs apps/sandbox
```

## Import tokens + components

```ts
import "@skeptic-ds/tokens/css";    // custom properties, light/dark
import "@skeptic-ds/ui/fonts.css";  // optional — Inter via Google Fonts
import "@skeptic-ds/ui/styles.css"; // component rules
```

`fonts.css` pulls Inter from Google Fonts via `@import`. If your environment
blocks external network requests (e.g. a sandboxed canvas), skip it — the
stylesheet already falls back to the platform system sans-serif.

```tsx
import { Button, Badge, Input, Field, Separator, Text } from "@skeptic-ds/ui";

function Example() {
  return (
    <>
      <Button variant="default" size="md">Save</Button>
      <Badge variant="secondary">New</Badge>
      <Input placeholder="Search…" />

      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" required placeholder="you@example.com" />
        <Field.Description>We'll never share your email.</Field.Description>
        <Field.Error match="valueMissing">Email is required.</Field.Error>
      </Field.Root>

      <Separator orientation="horizontal" />

      <Text as="p" size="lg" weight="semibold">Section title</Text>
      <Text variant="muted" size="sm">Supporting copy.</Text>
    </>
  );
}
```

## Dark mode

Set `data-theme="light"` or `data-theme="dark"` on any element (usually
`<html>` or a page root). With neither set, it follows the visitor's
`prefers-color-scheme`.

## Components (v1 scope)

| Component                          | Base                              | Notes |
| ----------------------------------- | ---------------------------------- | ----- |
| `Button`                            | plain `<button>`                   | `variant`: `default` \| `secondary` \| `outline` \| `ghost` \| `destructive` (default `"default"`). `size`: `sm` \| `md` \| `lg` (default `"md"`). `icon` + `label` for a square, icon-only button (defaults `variant` to `"ghost"`). |
| `Badge`                             | plain element (`useRender`)        | `variant`: `default` \| `secondary` \| `outline` \| `destructive` \| `tag` \| `status` (default `"default"`). Both `tag` and `status` take `color`: `gray` \| `red` \| `green` \| `yellow` \| `blue` \| `purple` \| `pink` \| `teal` \| `orange` — `tag` is the soft, pastel-tinted `--sk-color-label-*` wash; `status` instead shows a small solid `--sk-color-swatch-*` dot (the same look as `Chip`'s `statusColor`) for a fixed state rather than a category label. For a non-semantic tag (no status meaning), prefer a colour over `gray` — see `COMPOSITION.md` §13. |
| `Chip`                              | plain element (`useRender`)        | `leadingIcon`/`trailingIcon` slots; `onRemove` for a removable chip; `selected` for the filled/active look. |
| `Tabs`                              | Base UI `Tabs` (`@base-ui/react/tabs`) | `.Root/.List/.Tab/.Panel`. Segmented pill style — the active tab's own background shows selection, no `.Indicator`. |
| `Search`                            | plain element (`useRender`)        | A search input with a leading icon; `label` sets the accessible name (no visible `<label>`). |
| `Input`                             | plain `<input>`                    | Standalone styled input; use inside `Field` when you need label/description/error/validation. |
| `Field.Root/Label/Control/Description/Error` | Base UI `Field` (`@base-ui/react/field`) | `Field.Control` renders the `<input>` and carries `data-slot="input"`, so it's styled identically to a standalone `Input`. |
| `Separator`                         | Base UI `Separator` (`@base-ui/react/separator`) | `orientation` prop passes straight through and sets `data-orientation`. |
| `Text`                              | plain element (`as` prop, default `<span>`)       | `variant`: `body` \| `muted` \| `subtle` \| `danger` (default `"body"`). `size`: `xs` \| `sm` \| `md` \| `lg` \| `xl` (default `"md"`). `weight`: `normal` \| `medium` \| `semibold` (default `"normal"`). |
| `Toggle` / `ToggleGroup`            | Base UI `Toggle`/`ToggleGroup`      | A toggle is always a group of at least 2 pressed-state buttons — never a single one. `ToggleGroup`'s `items` prop (`{ value, label, "aria-label"?, disabled? }[]`) renders one `Toggle` per entry, so the number of buttons is just the length of that list; pass `children` instead to compose `Toggle`s by hand (e.g. icon-only items). `multiple` allows more than one pressed at once. |
| `ScrollArea`                        | Base UI `ScrollArea`                | `.Root/.Viewport/.Scrollbar/.Thumb`. |
| `Tooltip`                           | Base UI `Tooltip`                   | `.Root/.Trigger/.Portal/.Positioner/.Popup`. |
| `Modal`                              | Base UI `Dialog`                    | `.Root/.Trigger/.Portal/.Backdrop/.Popup/.Title/.Description/.Close`. Centered, page-blocking. See `COMPOSITION.md` for layout and for choosing Modal vs Popover vs Drawer. |
| `Popover`                            | Base UI `Popover`                   | `.Root/.Trigger/.Portal/.Positioner/.Popup/.Title/.Description/.Close`. Anchored, non-blocking. |
| `Drawer`                             | Base UI `Dialog` (not Base UI's own `Drawer` — no gesture support needed) | `.Root/.Trigger/.Portal/.Backdrop/.Popup/.Title/.Description/.Close`. Two variants via `.Popup`'s `variant` prop: `edge` (default) — full-height, right edge, backdrop, page-blocking; `floating` — inset from the viewport edges, no backdrop, non-blocking. See `COMPOSITION.md` for choosing between them. |
| `Thumbnail`                          | Base UI `Avatar`                   | `.Root/.Image/.Fallback`. A fixed-size, always-square image tile for a client/brand logo or icon tile (the rounded "app icon" look). `size`: `sm` \| `md` \| `lg` (default, `40px` — the existing List/Header/Dashboard convention) \| `xl` (`56px`, for a more prominent standalone logo). `color`: same 9 colour names as `Badge`'s `tag` variant, but a separate, fully saturated `--sk-color-swatch-*` token family (white text, dark for `yellow`) — for the fallback tile only, prefer one over the neutral default for a company/entity with no brand colour of its own, see `COMPOSITION.md` §13. |
| `Avatar`                             | Base UI `Avatar`                   | `.Root/.Image/.Fallback`. A fixed-size, always-circular image tile for a real person's profile photo — the circular counterpart to `Thumbnail`. `size`: `sm` \| `md` \| `lg` (default, `40px`) \| `xl` (`56px`). `color`: same 9-colour fallback-tile convention as `Thumbnail`, see `COMPOSITION.md` §13. |
| `Card`                               | plain element (`useRender`)        | `.Root/.Media/.Content/.Title/.Description/.Meta`. A flat bordered container — border only, never a shadow. `radius`: `xxl` (default, resting directly on the page canvas) \| `xl` (nested one level inside another surface, e.g. a floating Drawer's body). Formalizes the plain `Stack` + inline styles recipe already used in the Dashboard's flat card grid, see `COMPOSITION.md` §§3/5/9. The optional `Card.Media` slot bleeds a lead image to the card's own edges — across the top, or down the left edge with `orientation="horizontal"`. `Card.Content` holds the text parts: `Card.Title` (16/24 medium), `Card.Description` (14/20) and `Card.Meta` (14/20, subtle grey). |
| `ImagePlaceholder`                   | plain element (`useRender`)        | The content-image slot — a cover photo, hero image, inline picture at its own real, often non-square dimensions. With `src` + `alt` (required with `src`) it shows the image; with no `src`, or once it fails to load, a light-grey box with a centered, muted icon sized in percent, so it scales continuously with the box instead of snapping between `Icon`'s fixed steps. `fit`: `cover` (default) \| `contain`. `radius`: `none` \| `md` \| `lg` \| `xl` (default) \| `xxl` \| `full`. Size it through its parent (a wrapping `Stack`/`div` with a fixed height/width); distinct from `Thumbnail`/`Avatar`'s fixed-size identity tile — see `COMPOSITION.md` §10. Replaces the former `Image` component. |
| `Progress`                           | Base UI `Progress`                 | `.Root/.Track/.Indicator/.Label/.Value`. `variant`: `linear` (default, compose `Track`>`Indicator` like Base UI's own anatomy) \| `circular` (a self-contained percentage ring — pass just `value`). `size`: `sm` \| `md` \| `lg` \| `xl`. `value={null}` for indeterminate. Closes the gap where `Dropzone`'s uploading state was documented (`COMPOSITION.md` §10) as "a circular percentage ring" but only ever rendered plain text — `Dropzone.FileItem` now uses `Progress variant="circular"`. |
| `Menu`                               | Base UI `Menu`                     | `.Root/.Trigger/.Portal/.Positioner/.Popup/.Item/.Separator/.RadioGroup/.RadioItem/.RadioItemIndicator/.CheckboxItem/.CheckboxItemIndicator`. A small dropdown of actions, a single-select list (account/workspace switcher; trailing check) or a multi-select list (`CheckboxItem`; a small leading checkbox, menu stays open) anchored to its trigger. Compose `Trigger` with a real `Button` via `render`, same as `Popover.Trigger`. Closes the gap COMPOSITION.md §2 flagged from Figma node `1:4598`. |
| `Panel`                              | plain element (`useRender`)        | A floating surface with `Drawer`'s `floating` variant's exact visual weight (`radius-xl`, `shadow-level-2`) but none of Dialog's machinery — no trigger, no open/close state, no backdrop. For chrome that stays open alongside a canvas (an inspector, a layers list) rather than appearing/disappearing like an overlay. Positioning is the consumer's job, same as `Card`. |
| `Toolbar`                            | plain element (`useRender`)        | A floating pill (`radius-full`, `shadow-level-2`) of icon-only `Button`s; separate unrelated groups with the existing `Separator orientation="vertical"` rather than a new part. Positioning is the consumer's job, same as `Panel`. |
| `ListItem`                           | plain element (`useRender`)        | `.Root/.Content/.Title/.Subtitle/.Actions`. The system's most-reused row layout (`COMPOSITION.md` §6): a leading `Thumbnail` (not wrapped — drop one in directly), a truncated one-line title + muted subtitle column, and a trailing `Actions` cluster hidden until the row is hovered/focused. Promotes what was previously a hand-composed `Stack` recipe into a real component. |
| `Nav`                                | plain element (`useRender`)        | `.Root/.Item`. A side panel's page navigation: `.Root` is a `<nav>` landmark, each `.Item` a full-width, left-aligned link (an `<a>`, or your router's link via `render`) with an optional leading `icon`, a truncating label, and optional `trailing` content at the right edge (short helper text in a smaller, lighter grey, or a `Badge`). `active` marks the current page (`aria-current="page"` + `data-active`) — items are compact left-aligned rows (32px, 13px label, `radius-lg`), and hover and the selected item take a secondary Button's fill. `COMPOSITION.md` §11. |
| `TopBar`                             | plain element (`useRender`)        | `.Root/.Leading/.Center/.Trailing`. The app's top bar — promotes `COMPOSITION.md` §4's "Header" organism into a real component. Fixed `64px` height; `.Leading`/`.Trailing` size to their own content, `.Center` is a flexible slot that centers whatever it's given (a segmented Tabs-like control, `Search`, or anything else) — centered on the bar's own full width and capped to `--sk-layout-content-max-width` (the same `672px` `Canvas` uses), so it lines up with the page content below it regardless of `.Leading`/`.Trailing`'s own widths. `.Leading`'s name is usually plain text but can be a `Menu`-triggered dropdown button instead (e.g. a client/workspace switcher — see the `WithClientSwitcher` example). No background of its own — sits on the page's own `--sk-color-bg-subtle`. |
| `Canvas`                             | plain element (`useRender`)        | The white surface a page's content sits on — promotes `COMPOSITION.md` §1's shell into a real component. Inset from the page's `--sk-color-bg-subtle` background — only a free corner (visible gap before the real screen edge) is rounded, a flush one is square — scrolls its own content, and holds it to the system's fixed reading column (`--sk-layout-content-max-width`, `672px` — shared with `TopBar.Center`). `align`: `center` (default) \| `start`. `attach`: `bottom` (default — flush+rounded under a `TopBar` at the top, flush+square at the bottom) \| `none` (inset+rounded on every edge, floating). |

Foundations, forms, overlays, navigation & feedback (Heading, Stack, Icon,
Checkbox, Select, Toast, etc.) land in Phase 2/3; `Tabs`,
`Chip`, `Search`, `TextField`, `RichTextarea`, `DatePicker`, `Dropzone`,
`Toast`, `Modal`, `Popover`, `Drawer`, `Thumbnail`, `Avatar`, `Card`,
`Progress`, `Menu`, `Panel`, `Toolbar`, `ListItem`, `TopBar`, `Nav`, `ImagePlaceholder`
and `Canvas` have already landed,
built to match the Figma source file atom-for-atom. See `COMPOSITION.md` for how the
overlay components assemble into the Figma `Organisms` patterns (Header,
Dashboard, List, Modal/Popover, Drawer) as well as general screen-composition
rules (page shell, content width, vertical rhythm). **Next candidates**:
a colour-matted small image preview (a `Thumbnail`-sized real
image crop with a deliberate colour behind it, e.g. file/asset-type colour
coding — `Thumbnail.Image` is always `100%×100%` of its root, so there's no
way to show colour behind it even intentionally; a distinct, smaller gap
from `ImagePlaceholder`'s own cover-photo case, see `COMPOSITION.md` §10), Combobox,
DataTable — only once a real product needs one. Surfaced by the
fuller "Template insights" floating Drawer (Figma `103:64248`,
`visual-references/reference-drawer-floating`), which is a DataTable sibling
and a gap list in miniature — real gaps, not yet built because no product
has needed them:
- **Chart** — a line graph with an axis and a hover tooltip ("Average days
  to completion"). Composed today as an explicit labelled placeholder, never
  approximated with styled boxes — see `COMPOSITION.md` §9.
- **A segmented/stacked duration bar** — the colored horizontal bar
  visualizing phase-duration proportions, same "no primitive yet" bucket as
  Chart.
- **Pagination** — numbered pages with an active state (`1 2 3 4 5`); today
  only a bare `Button` pair (prev/next) exists.
- **DataTable** itself — sortable headers, row hover, a disclosure/expand
  affordance per row; tables are hand-stacked via `Stack` today, which is
  why they read flatter than Figma's.

Removed from scape-ds in the audit: `NavItem` (product-specific, not
Base UI-backed — see CHANGELOG). Its generic replacement is `Nav`, built
on `useRender` like `Button`.

## The `data-slot` convention

Component CSS (currently one file,
`packages/ui/src/styles/components.css` — splits into one CSS Module per
component in Phase 2) styles by attribute selector, not by class name:

1. The root DOM node of each visual "part" carries `data-slot="<name>"`.
2. Variant/size props mirror onto `data-variant`/`data-size` — never class
   names.
3. Components add **no CSS, no class names, no inline styles** of their own.
   All visual values come from Skeptic DS tokens (see `CLAUDE.md`).
4. Where a Base UI primitive exists, build on it. Where none exists
   (`Button`, `Badge`, `Text`), use a plain forwarded-ref element.

## Commands

```bash
pnpm build          # builds all packages
pnpm typecheck       # typechecks all packages
pnpm tokens:build    # one-shot token build
pnpm tokens:watch    # rebuild tokens on change
```
