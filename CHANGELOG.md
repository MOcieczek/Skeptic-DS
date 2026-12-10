# Changelog

All notable changes to this project are documented here. Format follows
[Conventional Commits](https://www.conventionalcommits.org/).

## [Unreleased]

### docs(chip): allow identity colours on the dot

- `Chip`'s `statusColor` is no longer limited to real statuses: it can also
  carry an arbitrary, stable colour per item (a project, a category), per
  `COMPOSITION.md` §13. Don't mix status and identity dots in one group.
  No API change. Adds an `IdentityColors` example and a sandbox row.

### feat(tokens): SF Mono code text style

- `--sk-typography-code` is now SF Mono, 400, 15px / 24px
  (`font: var(--sk-typography-code)`), with
  `--sk-letter-spacing-code: -0.015em` alongside it (it was 13px / 1.5
  in the system monospace stack, and unused).
- New tokens: `--sk-font-family-mono` ('SF Mono', then ui-monospace /
  SFMono-Regular / Menlo / Consolas / monospace as fallbacks) and
  `--sk-line-height-loose` (1.6).

### feat(menu): checkbox items for multi-select

- New `Menu.CheckboxItem` (wraps Base UI's `Menu.CheckboxItem`) and
  `Menu.CheckboxItemIndicator`: each option toggles on its own and the
  menu stays open by default. The indicator is a small leading checkbox
  (empty when unticked, filled with a check when ticked), always rendered
  so labels line up — distinct from a radio item's trailing check.
- `CheckboxList` example, test, docs and a sandbox demo.

### feat(card): horizontal layout and text parts

- `Card.Root` takes `orientation`: `"vertical"` (default, unchanged) or
  `"horizontal"`, which puts `Card.Media` down the card's left edge
  (size it with a fixed `width`) beside the text.
- New text parts, so every card shares one type style:
  `Card.Content` (groups the text, 8px apart), `Card.Title` (`<h3>`,
  `typography-body-lg-medium`, 16/24), `Card.Description` (`<p>`,
  `typography-subhead`, 14/20, `fg`) and `Card.Meta` (`<p>`, 14/20,
  `fg-subtle`).
- `Card.Media` lays a faint tint over its image (new semantic token
  `--sk-color-media-overlay`: 4% black in light mode, 4% white in dark).
- Examples and the sandbox use the new parts, plus a `Horizontal`
  example.

### fix(nav): compact Nav items

- `Nav.Item` is smaller: 32px tall (was 40px), a 13px label
  (`font-size-sm`, was `md`), 16px icon (`Icon` `sm`, was `md`), 12px
  trailing helper text, and `radius-lg` corners instead of a full pill.

### feat: Nav.Item trailing content; ghost-button styling

- `Nav.Item` takes an optional `trailing` node, rendered at the item's
  right edge (`data-slot="nav-item-trailing"`): short helper text shows
  smaller and in `fg-muted`, or pass a `Badge`.
- Nav items are now styled as a left-aligned ghost `Button` (40px, full
  radius, `fg` text); hover and the `active` item take a secondary
  `Button`'s fill.

### feat: add Nav

- New `Nav` component (`Nav.Root` + `Nav.Item`) for a side panel's page
  navigation: a `<nav>` landmark of full-width, left-aligned links with an
  optional leading `icon`, a truncating label, and an `active` prop that
  sets `aria-current="page"` and the selected fill. Items render an `<a>`
  or a router link via `render`.
- `COMPOSITION.md` §11's settings left-nav now uses it instead of
  hand-built text items.

### chore: generic placeholder copy in examples and sandbox

- Example and sandbox text now names the layer it fills ("Card title",
  "Label", "Option 1", "Tab 1"…) instead of app-specific copy. Example
  export names are unchanged. Rule recorded in `CLAUDE.md`.

### feat!: fold Image into ImagePlaceholder

- Removed the `Image` component (and its `ImageProps` type export).
  `ImagePlaceholder` is now the single content-image slot.
- `ImagePlaceholder` gains optional `src` + `alt` (`alt` required whenever
  `src` is set) and `fit` (`cover` default | `contain`). With a `src` it
  shows the image; with no `src`, or once the image fails to load, it shows
  the existing empty state. `ImageFit`/`ImageRadius` types now export from
  `ImagePlaceholder`.
- Migration: `<Image src alt fit radius />` → `<ImagePlaceholder src alt fit radius />`.
  The forwarded ref now points at the wrapping `div`, not the `<img>`; the
  image itself carries `data-slot="image-placeholder-image"` (the old
  `data-slot="image"` is gone).
- Card examples, the sandbox, docs and the `reference-content` visual
  reference updated to match.

### feat!: Phase 1 — monorepo restructure, token pipeline, light/dark

- Converted to a pnpm workspace: `packages/tokens` (`@skeptic-ds/tokens`),
  `packages/ui` (`@skeptic-ds/ui`), `apps/sandbox`.
- Tokens are now DTCG JSON (`packages/tokens/src/core`, `src/brand`,
  `semantic/`), built with Style Dictionary to CSS custom properties
  (`pnpm tokens:build` / `tokens:watch`) and a token manifest
  (`build/tokens.json`) with tier/type/alias/resolved-value/ownership per
  the `CONTRACT.md` draft.
- Added light/dark mode: `[data-theme="light"|"dark"]`, defaulting to
  `prefers-color-scheme`, with `color-scheme` set to match.
- Added a z-index scale, split motion into duration + easing tokens, added
  a reduced-motion rule, and named semantic typography styles
  (body/body-sm/label/heading-1..4/code).
- Removed `NavItem` from the system per the audit (product-specific, not
  Base UI-backed).
- Added `CONTRACT.md` (public API for Brand Canvas) and a fuller
  `CLAUDE.md` operating manual.
- Component CSS is still one interim file
  (`packages/ui/src/styles/components.css`) pending the Phase 2 split into
  per-component CSS Modules.

### chore!: rename scape-ds to Skeptic DS

- Package renamed `scape-ds` → `skeptic-ds`.
- Repo folder renamed to `skeptic-ds` (git remote left as-is; rename on GitHub separately if desired).
- CSS custom properties now carry the `--sk-` prefix (previously unprefixed, e.g. `--color-fg` → `--sk-color-fg`).
- Docs, config and lockfile updated to match. No component behavior, props, or visual output changed.
