# Skeptic DS — working rules

## Adding a component = 3 steps, same commit

A component is not "added" until all three are done together:

1. **Component file** in `src/<Name>.tsx` — build on Base UI where a primitive
   exists; use a plain forwarded-ref element where none exists (e.g. `Button`,
   `Badge`). Follows the `data-slot` + `data-variant`/`data-size` convention.
   Forwards ref; spreads remaining props/`className`.
2. **CSS rules** in `design-system.css` targeting `[data-slot="<name>"]`.
   Tokens only — no hardcoded colors/spacing/radii/shadows.
3. **Export from `src/index.ts`** — `export { <Name> } from "./<Name>.js"` (+
   its prop types). **This step is the one that gets forgotten.** Skipping it
   means the component builds and typechecks fine but is invisible to every
   consumer (canvas, app) — it was never actually usable.

When asked to add a component, do all three automatically and confirm the
export step specifically was done.

## Breaking vs. additive

- **Breaking — flag before doing:** renaming a component, changing an existing
  prop, changing a `data-slot` value. These ripple into the canvas and app
  that consume this package.
- **Additive — just do it:** adding a new component, adding a new prop/variant
  that doesn't change existing behavior, adding new tokens.

## Git

Commit/PR only when asked — this is how versions get published, not part of
the moment-to-moment loop (consumers link to this local folder). Don't push
or open PRs unprompted.
