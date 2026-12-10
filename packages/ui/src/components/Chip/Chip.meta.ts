import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Chip",
  description:
    "A small pill — matches Figma's Chips atom. Composes a leading icon (or a coloured dot via `statusColor`, for a status or an item's own identity colour), a label, and either a trailing remove button (`onRemove`) or a trailing glyph (`trailingIcon`, e.g. a chevron for a dropdown-opening chip). `selected` gives the darker, filled look used once a filter chip is applied.",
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
      "Use `statusColor` for a status chip (\"Active\", \"Paused\") instead of a leading icon — it renders a small solid circle in the same saturated `--sk-color-swatch-*` palette as `Thumbnail`'s `color` prop (COMPOSITION.md §13), not Badge's pale tag tint; a small dot needs to read as real colour, not a pastel wash.",
      "`statusColor` can also carry an arbitrary colour that tells items apart (one per project, customer or category, e.g. in a row of filter chips). Pick one of the 8 non-gray colours pseudo-randomly per item and keep it stable (e.g. hashed from its name/id), per COMPOSITION.md §13. Use the same colour wherever that item appears.",
    ],
    dont: [
      "Don't put both `onRemove` and `trailingIcon` — `onRemove` takes precedence and `trailingIcon` is ignored.",
      "Don't put both `leadingIcon` and `statusColor` — `statusColor` takes precedence and `leadingIcon` is ignored.",
      "Don't mix the two meanings of `statusColor` in one group of chips — either every dot is a status or every dot is an item's identity colour, otherwise a random green reads as \"Active\".",
      "Don't rely on the dot alone — it's decorative and has no accessible name, so the label must name the status or item.",
    ],
  },
};
