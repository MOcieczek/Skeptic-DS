# Responsive — how Skeptic DS behaves as the viewport changes

Skeptic DS is a **desktop web design system by default** — Figma's source
frames are all desktop canvases, and no component ships a mobile variant.
That does not mean components are allowed to break at narrower widths: every
component must stay usable (no clipped content, no page-level horizontal
scroll) as the viewport shrinks, even though no one has designed a dedicated
mobile layout for it. This file is the contract for that: what Skeptic DS
guarantees on its own, what it deliberately leaves to the product, and the
breakpoint scale to use when the product needs its own `@media` rules.

Read this before composing any multi-column or multi-section page-level
layout (see also `COMPOSITION.md` for organism-level assembly) and before
assuming a component will "just" reflow on a phone-width viewport.

## 1. The three tiers of responsive behavior

Every component in the system falls into exactly one of these. When adding a
new component, decide which tier it belongs to and document it in its
`.meta.ts` `usage` block (or here, for the Phase 1 flat components that don't
have one yet).

### Tier A — fluid automatically, no action needed

The component's own CSS already clamps itself to the viewport. Nothing to do
in product code.

| Component | How |
|---|---|
| `Modal.Popup` | `width: min(calc(100vw - var(--sk-space-9)), 480px)` — shrinks below 480px once the viewport can't fit it plus its gutter. |
| `Drawer.Popup` (`edge`) | `width: min(100vw, 480px)` — never wider than the viewport. |
| `Drawer.Popup` (`floating`) | `width: min(calc(100vw - var(--sk-space-6) * 2), 608px)`, inset from all four viewport edges. |
| `Popover.Positioner`, `Select.Positioner`, `Tooltip.Positioner` | Base UI's floating-ui–based anchor positioning auto-flips/shifts to stay inside the viewport — don't hardcode a `side` assuming there's always room on one side. |
| `Button`, `Badge`, `Chip`, `Thumbnail`, `Text`, `Heading`, `Field`/`Input`/`Textarea`, `Checkbox`, `Radio`, `Switch` | Intrinsically sized (content- or token-sized), no fixed/viewport-relative widths to break. |

### Tier B — fluid, but only if the consumer opts in

The component has no built-in wrapping or stacking behavior; it will hold
its row layout and overflow a narrow container unless the product tells it
to wrap.

| Component | What to do |
|---|---|
| `Stack` (`direction="row"`) | `wrap` defaults to `false` (matches a raw CSS `flex-wrap: nowrap`). Pass `wrap` on any row `Stack` whose children aren't all fixed-count/fixed-width — a button toolbar, a tag list, a row of `Thumbnail`s. |
| `CheckboxGroup`, `RadioGroup` | Already column-stacked by default — no action needed, listed here only so it's clear they're *not* Tier A because of anything viewport-aware; they're just vertical.) |

### Tier C — scrolls internally rather than reflowing

The component caps its own width at `100%` of its container and scrolls its
content horizontally instead of forcing the page wider. This is a component
behavior (not a product opt-in), but it means content can be clipped from
view unless the user scrolls — don't assume every item is visible at every
width.

| Component | Behavior |
|---|---|
| `Tabs.List` | `max-width: 100%; overflow-x: auto;`. A tab strip with more tabs than fit scrolls horizontally instead of overflowing the page. |
| `ToggleGroup` (`[data-slot="toggle-group"]`) | Same pattern — scrolls instead of overflowing. |

If a tab/toggle strip regularly has enough items to need this on common
viewports, that's a sign the product should shorten labels, reduce item
count, or move to a different pattern (e.g. `Select`) rather than lean on
the scroll fallback as the primary UX.

### Known fixed-size exception

`DatePicker`'s calendar grid is intrinsically sized (7 fixed-width day
cells) and does **not** shrink — it's a touch-target-sized grid, not prose,
and shrinking the cells would make dates hard to tap. If you place it inside
a narrow container (e.g. a `Drawer` on a small viewport), give the
*container* a horizontal scroll (`overflow-x: auto`) rather than expecting
`DatePicker` itself to compress.

## 2. Breakpoint scale

Primitive tokens in `packages/tokens/src/core/breakpoint.json`, same
sm/md/lg/xl naming as `ThumbnailSize`/font-size scales:

| Token | Value | Typical use |
|---|---|---|
| `--sk-breakpoint-sm` | `640px` | Large phone / small tablet portrait |
| `--sk-breakpoint-md` | `768px` | Tablet portrait |
| `--sk-breakpoint-lg` | `1024px` | Tablet landscape / small desktop |
| `--sk-breakpoint-xl` | `1280px` | Standard desktop (the system's design baseline) |

**Important CSS limitation — read before using these:** CSS custom
properties cannot be used inside an `@media` condition (`@media
(min-width: var(--sk-breakpoint-md))` is invalid and will be silently
ignored by the browser). These tokens exist so the scale is a single,
documented, enumerable source of truth — for the token manifest
(`packages/tokens/build/tokens.json`, `tier: "primitive"`), for
cross-referencing in docs, and for any JS code that reads breakpoints via
`matchMedia`. When you write an actual `@media` rule in product CSS, copy
the literal pixel value from the table above:

```css
/* apps/*: correct */
@media (min-width: 768px) { /* ... */ }

/* invalid — do not do this */
@media (min-width: var(--sk-breakpoint-md)) { /* ... */ }
```

Skeptic DS v1 does not ship page-level responsive templates or
breakpoint-driven component variants (e.g. a `direction` prop that changes
per breakpoint) — that's product-level composition, using the scale above,
same as any other product CSS. A component's own CSS (`packages/ui`) should
rarely need an `@media (min-width: …)` rule at all; Tiers A and C above are
how components stay usable across widths without one. Reach for a plain
`@media (max-width: …)` query in product code when a *page layout* needs to
change shape (e.g. a sidebar becoming a top stack) — that decision belongs
to the product, not the component.

## 3. Do / Don't for anyone (human or AI agent) assembling a page

- **Do** pass `wrap` to any row `Stack` whose child count or widths aren't
  fixed (Tier B).
- **Do** trust `Modal`/`Drawer`'s built-in viewport clamping — don't add
  your own `max-width`/`width` override on `.Popup` to "make it responsive";
  it already is.
- **Do** trust `Popover`/`Select`/`Tooltip` positioning to avoid viewport
  edges automatically — don't hardcode `side`/`align` assuming there's
  always room on the right or below.
- **Do** test any new page-level layout at a narrow width (≤ `640px`) before
  calling it done — Tier C components will scroll rather than break, but a
  product-level grid/flex layout outside Skeptic DS components can still
  overflow if you don't check it.
- **Don't** assume a component will wrap or shrink unless it's listed as
  Tier A or C above — Tier B components overflow their container until you
  pass `wrap` (or build your own wrapping container).
- **Don't** write `@media (min-width: var(--sk-breakpoint-*))` — copy the
  literal pixel value (§2).
