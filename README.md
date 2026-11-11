# Skeptic DS

A styled component layer built on [Base UI](https://base-ui.com), assembled around
`design-system.css` — a token-driven, greyscale/Inter stylesheet with soft shadows,
compact spacing, and light rounding.

All visuals live in `design-system.css`. The components in this package emit
structure and `data-slot`/`data-variant`/`data-size` attributes only — they don't
carry any CSS or class names of their own.

## Install

Copy this folder into your project (or publish it to a registry), then:

```bash
npm install
```

Peer dependencies: `react` and `react-dom` (`^17 || ^18 || ^19`). `@base-ui/react`
is a direct dependency and installs automatically.

## Import the CSS

Import the stylesheet once at your app root, before any components render:

```ts
import "skeptic-ds/design-system.css";
```

Optionally, load Inter (the stylesheet's `--sk-font-sans` expects it) the same way:

```ts
import "skeptic-ds/fonts.css";
```

`fonts.css` pulls Inter from Google Fonts via `@import`. If your environment
blocks external network requests (e.g. a sandboxed canvas), skip it — the
stylesheet already falls back to the platform system sans-serif.

## Import components

```tsx
import { Button, Badge, Input, Field, Separator, Text } from "skeptic-ds";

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

## Components

| Component                          | Base                              | Notes |
| ----------------------------------- | ---------------------------------- | ----- |
| `Button`                            | plain `<button>`                   | `variant`: `default` \| `secondary` \| `outline` \| `ghost` \| `destructive` (default `"default"`). `size`: `sm` \| `md` \| `lg` (default `"md"`). |
| `Badge`                             | plain `<span>`                     | `variant`: `default` \| `secondary` \| `outline` \| `destructive` (default `"default"`). |
| `Input`                             | plain `<input>`                    | Standalone styled input; use inside `Field` when you need label/description/error/validation. |
| `Field.Root/Label/Control/Description/Error` | Base UI `Field` (`@base-ui/react/field`) | `Field.Control` renders the `<input>` and carries `data-slot="input"`, so it's styled identically to a standalone `Input`. |
| `Separator`                         | Base UI `Separator` (`@base-ui/react/separator`) | `orientation` prop passes straight through and sets `data-orientation`. |
| `Text`                              | plain element (`as` prop, default `<span>`)       | `variant`: `body` \| `muted` \| `subtle` \| `danger` (default `"body"`, controls color). `size`: `xs` \| `sm` \| `md` \| `lg` \| `xl` (default `"md"`). `weight`: `normal` \| `medium` \| `semibold` (default `"normal"`). Use `as="p"`, `as="h1"`, `as="label"`, etc. to change the rendered tag. |

Every component forwards its ref and spreads any remaining props/`className`, so
you can extend them normally (`onClick`, `disabled`, `name`, custom `className`
for layout, etc.) — just don't fight the `data-slot`/`data-variant`/`data-size`
attributes the stylesheet targets.

## The `data-slot` convention

`design-system.css` styles components by attribute selector, not by class name.
Every future component you add to this package should follow the same contract:

1. The root DOM node of each visual "part" carries `data-slot="<name>"`
   (e.g. `data-slot="button"`, `data-slot="field-label"`).
2. Variant/size props are mirrored onto `data-variant` / `data-size` — never
   encoded as class names or inline styles.
3. Components add **no CSS, no class names, no inline styles** of their own.
   All visual values (color, spacing, radius, shadow, typography) live in
   `design-system.css`'s token layer (`:root`). To restyle the system, edit
   tokens there — not the components.
4. Where a Base UI primitive exists, build on it (for state attributes like
   `data-disabled`, `data-open`, `data-invalid`, which the stylesheet already
   targets). Where none exists (`Button`, `Badge`), use a plain forwarded-ref
   element.

## Build / typecheck

```bash
npm run build       # emits dist/ (JS + .d.ts)
npm run typecheck   # type-check only, no emit
```

Both run clean out of the box.
