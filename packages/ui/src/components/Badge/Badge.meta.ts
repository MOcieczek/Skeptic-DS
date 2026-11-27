import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Badge",
  description:
    "A small static pill — a category/status label, not an interactive control (see Chip for that). `tag` tints the whole pill in a pale `--sk-color-label-*` wash for a category/filter label; `status` instead shows a small solid `--sk-color-swatch-*` dot next to a plain-toned label, for a fixed state like \"Active\"/\"Paused\" — the same status-dot treatment as Chip's `statusColor`, in a non-interactive Badge instead of a clickable Chip.",
  wraps: null,
  category: "display",
  parts: ["Badge"],
  props: {
    variant: ["default", "secondary", "outline", "destructive", "tag", "status"],
    color: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
  },
  dataAttributes: ["data-slot=badge", "data-variant", "data-color", "data-slot=badge-status"],
  componentTokens: [],
  examplesFile: "Badge.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Badge" },
  usage: {
    do: [
      "Use variant=\"tag\" for a plain category/filter label — a pale tinted wash, e.g. a type or group name on a Card.",
      "Use variant=\"status\" for a fixed state (\"Active\", \"Paused\", \"Draft\") that should read as real colour via a small solid dot, not a pastel wash — the same look as Chip's statusColor, for a non-interactive pill.",
      "Use default/secondary/destructive/outline for a plain count or label pill with no colour-coding (e.g. a notification count, a generic \"New\" marker).",
    ],
    dont: [
      "Don't use Badge for anything clickable or removable — reach for Chip instead (onRemove, render={<button />}, selected).",
      "Don't approximate variant=\"status\" by hand-tinting a tag Badge, or vice versa — they're separate variants; set variant to the one you mean.",
    ],
  },
};
