# Contract — what Brand Canvas (or any tool) can rely on

This is the public API of Skeptic DS and every fork of it. A breaking change to
anything in this document needs a major version bump and a CHANGELOG entry.
If you're building Brand Canvas integration against this repo, this is the
file to read first.

Status legend: **live** (works today) · **planned** (documented now, lands in
a later phase — see README's phase list).

## 1. Tokens are the editable surface — **live**

Source of truth: DTCG JSON files under:

- `packages/tokens/src/core/**/*.json` — upstream-owned scales (color ramp,
  space, radius, shadow, type scale, motion, z-index, breakpoint — see
  `RESPONSIVE.md` for the last one; it's a reference scale for `@media`
  rules in product code, not a CSS custom property usable inside a media
  condition)
- `packages/tokens/src/brand/**/*.json` — fork-owned raw brand values
  (palette accents, font family)
- `packages/tokens/semantic/**/*.json` — upstream-owned token *names*,
  fork-owned *values* (incl. one file per mode: `color.light.json`,
  `color.dark.json`)

Brand Canvas edits a fork by writing these JSON files directly — never the
generated CSS. After an edit, run:

```bash
pnpm tokens:build   # one-shot
pnpm tokens:watch   # regenerates on every change
```

This writes `packages/tokens/build/css/tokens.css` (CSS custom properties,
prefix `--sk-`, configurable via the `PREFIX` constant in
`packages/tokens/build-tokens.mjs`) and `packages/tokens/build/tokens.json`
(the token manifest, below). Both are generated — never hand-edited, and both
are gitignored.

Modes: `[data-theme="light"]` / `[data-theme="dark"]` on any element,
defaulting to `prefers-color-scheme` when no `data-theme` is set anywhere in
the ancestor chain. `color-scheme` is set to match in all three cases.

## 2. Token manifest — **live**

`packages/tokens/build/tokens.json`:

```json
{
  "tokens": {
    "sk-color-bg": {
      "name": "sk-color-bg",
      "cssVariable": "--sk-color-bg",
      "tier": "semantic",
      "owner": "fork-owned",
      "type": "color",
      "alias": { "light": "{color.white}", "dark": "{color.gray.900}" },
      "value": { "light": "#ffffff", "dark": "#18181b" }
    },
    "sk-space-4": {
      "name": "sk-space-4",
      "cssVariable": "--sk-space-4",
      "tier": "primitive",
      "owner": "upstream-owned",
      "type": "dimension",
      "alias": "8px",
      "value": "8px"
    }
  }
}
```

Fields:
- `tier`: `"primitive"` (core/brand) or `"semantic"`.
- `owner`: `"upstream-owned"` or `"fork-owned"` — whether Brand Canvas should
  treat it as safe to edit in a fork without flagging an upstream divergence.
  Core scales are upstream-owned; brand primitives and all semantic *values*
  are fork-owned.
- `alias`: the raw `$value` as authored (a `{reference}` string, a literal,
  or an object/array for composite types like `shadow`/`typography`).
- `value`: the fully resolved value Brand Canvas should render with.
- Tokens that vary by mode (currently: semantic color) carry `alias`/`value`
  as `{ light, dark }` objects instead of a plain scalar — check `typeof
  value === "object"` to tell the two shapes apart.

## 3. Component manifest — **planned** (Phase 4)

`packages/ui/manifest.json`, generated from each component's `.meta.ts`.
Planned shape:

```json
{
  "components": {
    "Button": {
      "wraps": null,
      "category": "action",
      "parts": ["Button"],
      "props": { "variant": ["default", "secondary", "outline", "ghost", "destructive"], "size": ["sm", "md", "lg"] },
      "componentTokens": [],
      "examplesFile": "Button.examples.tsx",
      "thumbnailExample": "Variants",
      "defaultSpec": { "part": "Button" }
    }
  }
}
```

`category`, `thumbnailExample` and `defaultSpec` are optional, additive fields on
`ComponentMeta` (`packages/ui/src/meta-types.ts`) — a declared composition
tree for "what a default instance looks like," so a tool assembling a page
doesn't have to run example code to work that out. `defaultSpec` nodes name
either one of the component's own `parts` (dot notation, e.g.
`"Select.Trigger"`) or, for a required child from another component, that
component's own part name (e.g. `"Checkbox"` inside `CheckboxGroup`'s
`defaultSpec`) — only the parts an actual default instance uses, not every
declared part.

Until this lands, Brand Canvas should read the component source directly
(`packages/ui/src/components/*.tsx`) and the table in `README.md`.

## 4. Renderable examples — **planned** (Phase 2/3)

Each component folder will include `Component.examples.tsx`, exporting named
examples that render standalone (no app context beyond the token CSS import).
Not present yet — the current v1 components have no examples file.

## 5. Consumable as a local package — **live**

Brand Canvas (or any Next.js app) depends on a Skeptic DS checkout via a
workspace or path link and imports, in this order:

```ts
import "@skeptic-ds/tokens/css";   // custom properties, light/dark
import "@skeptic-ds/ui/fonts.css"; // optional — Inter via Google Fonts
import "@skeptic-ds/ui/styles.css"; // component rules (data-slot based)
import { Button, Field, /* … */ } from "@skeptic-ds/ui";
```

Order matters: component rules assume the token custom properties already
exist in scope. With Next.js App Router, import the CSS in a root layout and
mark any file that uses Skeptic DS components `"use client"` where Base UI
needs it (interactive primitives — Field, Toggle, Tooltip, ScrollArea).

No bundler config beyond `transpilePackages: ["@skeptic-ds/ui", "@skeptic-ds/tokens"]`
in `next.config.js` when consuming the workspace packages directly (uncompiled
TS/CSS).

## 6. Composition rules — **live**

`COMPOSITION.md` documents general screen composition (app shell, content
width, vertical rhythm) and how components assemble into organisms (Header,
Dashboard, List, Modal, Popover, Drawer — both its `edge` and `floating`
variants — Content) — which overlay primitive to reach for, the shared
elevation/z-index scale, and the internal layout pattern for each. It's
prose, not a structured manifest (there's no composition schema yet,
same as the component manifest above) — read it as design-system usage
guidance an LLM or a product builder follows when assembling a surface, on
top of the structural `parts`/`props`/`componentTokens` each component's own
`.meta.ts` already states. Add this file to a Brand Canvas integration's
reading list alongside this one.

**Before building any screen, check `visual-references/` first** — real,
running example screens (plus the Python specs/scripts that generate them)
built from this exact system, indexed in `visual-references/README.md` by
which `COMPOSITION.md` organism each one demonstrates. A concrete, verified
example is a far more reliable starting point than deriving a composition
from `COMPOSITION.md`'s prose alone, even when a section there already
describes the pattern in words — prose leaves room to improvise exactly the
details (which component, what shape/color, what width) that make generated
output drift from this system's real look. Only fall back to the prose rules
when no reference covers what you're building.

## Versioning

Skeptic DS follows semver with Conventional Commits. A change to any section
above is breaking: bump the major version and add a CHANGELOG entry before
merging.
