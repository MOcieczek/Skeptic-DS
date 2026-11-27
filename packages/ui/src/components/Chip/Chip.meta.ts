import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Chip",
  description:
    "A small pill — matches Figma's Chips atom. Composes a leading icon (or a coloured status dot via `statusColor`), a label, and either a trailing remove button (`onRemove`) or a trailing glyph (`trailingIcon`, e.g. a chevron for a dropdown-opening chip). `selected` gives the darker, filled look used once a filter chip is applied.",
  wraps: null,
  category: "display",
  parts: ["Chip"],
  props: {
    leadingIcon: "ReactNode",
    statusColor: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
    trailingIcon: "ReactNode",
    selected: "boolean",
    onRemove: "() => void",
    removeLabel: "string",
  },
  dataAttributes: ["data-slot=chip", "data-selected", "data-slot=chip-status", "data-color"],
  componentTokens: [],
  examplesFile: "Chip.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Chip" },
  usage: {
    do: [
      "Use `render={<button />}` (the `useRender` pattern) to make the whole chip clickable, e.g. to toggle `selected`.",
      "Use `onRemove` for a removable filter/tag chip; use `trailingIcon` for a chip that opens a dropdown instead.",
      "Use `statusColor` for a status chip (\"Active\", \"Paused\") instead of a leading icon — it renders a small solid circle in the same saturated `--sk-color-swatch-*` palette as `Thumbnail`'s `color` prop (COMPOSITION.md §13), not Badge's pale tag tint; a status dot needs to read as real colour, not a pastel wash.",
    ],
    dont: [
      "Don't put both `onRemove` and `trailingIcon` — `onRemove` takes precedence and `trailingIcon` is ignored.",
      "Don't put both `leadingIcon` and `statusColor` — `statusColor` takes precedence and `leadingIcon` is ignored.",
      "Don't reach for `statusColor` for the pseudo-random per-entity colour convention (§13's `label_color`) — that's for a person/customer Thumbnail or a plain category Badge tag, not a chip; `statusColor` is for a chip whose colour is a real, fixed state.",
    ],
  },
};
