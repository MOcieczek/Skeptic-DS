# Skeptic DS — working rules

Operating manual for any agent building a product on Skeptic DS, or on a
fork of it. Read this before touching the package.

## The one rule

**Always use a Skeptic DS component.** Never reach for a raw Base UI
primitive or a raw HTML control (`<button>`, `<input>`, `<select>`...) in
product code (`apps/*`) when `@skeptic-ds/ui` already has one. If the system
is missing something a product genuinely needs, add it to the system (see
"Adding a component" below) rather than reaching around it.

## Composing a screen

Not sure which component fits a given need (Modal vs. Drawer vs. Popover,
Switch vs. Checkbox, Badge vs. Chip, ...)? Check
[`USAGE.md`](./USAGE.md) first — it documents when to reach for each
component, grounded in this system's own `.meta.ts` files and in published
guidance from established component libraries, not invented.

Before assembling any page-level surface (a dashboard, a list, a settings
panel, a modal, an app header) — in `apps/*` or in a consuming product —
check [`visual-references/`](./visual-references/) first: real, running
screens built from this exact system, plus the scripts that generate them,
indexed by which organism each one demonstrates. A concrete, already-correct
example is more reliable than deriving a composition from `COMPOSITION.md`'s
prose alone, even when a section there already describes the pattern in
words. Read `COMPOSITION.md` for the rules a reference doesn't cover, and
each component's own `.meta.ts` (`do`/`dont`, `parts`, `props`) before
treating any composition as finished.

## Placeholder copy

Text in examples, the sandbox and visual references is the name of the
text layer it fills — "Card title", "Card byline", "Card description",
"Tag", "Button" — never realistic copy that suggests a particular kind of
app (an article title, an author's name, "Read"/"Bookmark", topic tags).
Only very generic words like "Save" or "Cancel" are allowed.

## Tokens — which tier, when

Three tiers, in `packages/tokens`. Components and product code may only
reference tiers 2 and 3 — never reach past a semantic token to a primitive
unless you're defining a new semantic token.

1. **Primitive** (`src/core/` + `src/brand/`) — raw values: a color ramp
   step, a spacing step, a shadow. Never referenced directly from component
   CSS.
2. **Semantic** (`semantic/`) — intent: `--sk-color-bg`, `--sk-color-fg`,
   `--sk-color-border-strong`. This is what component CSS and product code
   should reach for. Defined per mode (light/dark).
3. **Component** (`packages/ui/src/theme/`, currently empty) — a knob a
   specific component needs, defaulting to a semantic or primitive token.
   Add one only when a component genuinely needs its own override point —
   not speculatively.

No hardcoded colors, spacing, radii, shadows, durations, or font sizes
anywhere in `packages/ui`. If you need a new value, add a token first.

This rule is about the design system's own chrome and components. It
doesn't apply to a specific tenant/client's own real brand colour value
appearing as product *content* (e.g. a white-label client's logo tint on a
`Thumbnail`'s inline `style`, sourced from that client's own brand data) —
that's external data being displayed, not a design-system value, and
doesn't need (or get) a token. If a value is standing in for something the
design system itself should offer a token for, add the token; if it's
literally a specific external client's own colour, pass it through as data.

After editing any file under `packages/tokens/src` or `packages/tokens/semantic`,
run `pnpm tokens:build` (or keep `pnpm tokens:watch` running) before the
change shows up anywhere.

## Base UI docs take precedence over memory

Base UI ships its docs as markdown inside the package:
`node_modules/@base-ui/react/docs/react/`. The API has changed across
versions — **read the relevant doc before building or changing a component**,
don't rely on remembered API shape. `handbook/composition.md` and
`utils/use-render.md` matter most for how Skeptic DS wraps primitives.

## Upstream-owned vs fork-owned

- `packages/tokens/src/core/`, `packages/ui/src/components/` (behavior) —
  **upstream-owned**. A fork may still edit these, but every such change must
  be logged in that fork's `UPSTREAM.md` — it's a candidate to merge back
  into the template.
- `packages/tokens/src/brand/`, `packages/tokens/semantic/*` (values),
  `packages/ui/src/theme/` — **fork-owned**. Edit freely, no logging needed.
- `apps/sandbox` (or the client product app in a fork) — the product, not
  the system. Anything here is fair game.

## Adding a component

A component isn't "added" until all of these are done, same commit:

1. **Folder**: `packages/ui/src/components/<Name>/` containing
   `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`, `<Name>.meta.ts`
   (description, parts, props, variants, component tokens it exposes, usage
   do/don't, which Base UI component it wraps), `<Name>.examples.tsx`
   (named exports covering every variant/size/state — these must render
   standalone, no app context beyond the token CSS).
   (Note: of the components carried over in Phase 1, Separator, ScrollArea,
   and Tooltip are still flat files pending this treatment in Phase 2/3 —
   Button, Badge, Field, Input, Text, Toggle, and ToggleGroup have already
   been migrated. Follow the full folder convention for anything new or
   touched from Phase 2 onward.)
2. Build on the matching Base UI primitive where one exists; for a plain
   element (`Button`, `Badge`) use Base UI's `useRender`/`render` prop
   pattern so the API stays consistent with the rest of the system. Forward
   `ref`, spread `className`/`render`/remaining props.
3. Root DOM node of each part carries `data-slot="<name>"`; variants/sizes
   mirror onto `data-variant`/`data-size` — never class names.
4. Tokens only in CSS (see above); the lint rule in `packages/ui` fails the
   build on a raw value.
5. Export from `packages/ui/src/index.ts` — the step that gets forgotten.
   Skipping it means the component builds and typechecks but is invisible to
   every consumer.
6. Regenerate `packages/ui/manifest.json` (once the Phase 4 script exists).

**Bar for adding one at all**: a real product need in `apps/*`, not
speculation. v1 scope is intentionally small — check `README.md`'s
component table and "Next candidates" list before adding something new.

## Breaking vs. additive

- **Breaking — flag before doing:** renaming a component, changing an
  existing prop, changing a `data-slot` value, anything in `CONTRACT.md`.
  These ripple into Brand Canvas and every product built on this system.
- **Additive — just do it:** a new component, a new prop/variant that
  doesn't change existing behavior, a new token.

## CONTRACT.md is a public API

`CONTRACT.md` documents what Brand Canvas (or any tool) can rely on: the
token manifest shape, the component manifest shape, the examples contract,
and how a consumer imports this package. Keep it in sync with reality — a
breaking change to anything it describes needs a major version bump and a
CHANGELOG entry.

## Commands

```bash
pnpm dev            # runs apps/sandbox (Vite)
pnpm build          # builds all packages
pnpm typecheck      # typechecks all packages
pnpm test           # runs all package tests (once Phase 2 adds them)
pnpm lint           # lints all packages (once Phase 4 adds config)
pnpm tokens:build   # one-shot token build (DTCG JSON -> CSS + manifest)
pnpm tokens:watch   # rebuilds tokens on every source change
```

## Git

Commit/PR only when asked — this is how versions get published, not part of
the moment-to-moment loop (consumers link to this local checkout via
workspace/path). Don't push or open PRs unprompted.
