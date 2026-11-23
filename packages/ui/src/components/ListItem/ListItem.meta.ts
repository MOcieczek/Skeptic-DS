import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "ListItem",
  description:
    "A single row in the system's most-reused list layout (COMPOSITION.md §6) — a leading Thumbnail, a truncated title + muted subtitle column, and a trailing cluster of actions that stays hidden until the row is hovered or focused. Promotes the hand-composed 'List' recipe into a real component.",
  wraps: null,
  category: "layout",
  parts: ["ListItem.Root", "ListItem.Content", "ListItem.Title", "ListItem.Subtitle", "ListItem.Actions"],
  props: {},
  dataAttributes: [
    "data-slot=list-item",
    "data-slot=list-item-content",
    "data-slot=list-item-title",
    "data-slot=list-item-subtitle",
    "data-slot=list-item-actions",
  ],
  componentTokens: [],
  examplesFile: "ListItem.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: {
    part: "ListItem.Root",
    children: [
      { part: "Thumbnail.Root", children: [{ part: "Thumbnail.Fallback" }] },
      {
        part: "ListItem.Content",
        children: [{ part: "ListItem.Title" }, { part: "ListItem.Subtitle" }],
      },
      { part: "ListItem.Actions" },
    ],
  },
  usage: {
    do: [
      "Put a Thumbnail.Root (size=\"lg\", the default — this row's 40px gap/padding is tuned for it) directly inside ListItem.Root, before ListItem.Content — this component doesn't wrap Thumbnail itself, so shape/color/image are whatever that instance needs (COMPOSITION.md §13/§13a).",
      "Give ListItem.Title plain text only — it already truncates to one line (ellipsis, never wrap). For a status subtitle like \"Active\", put an Icon (colored to match the state) and a muted Text side by side inside ListItem.Subtitle — color lives on the icon, never the text (COMPOSITION.md §6).",
      "Put ListItem.Actions last, as a sibling of ListItem.Content, with ghost Buttons (and an icon-only Button for a trailing overflow menu) flush together, no gap between them — each already carries its own padding. It's hidden until the row is hovered/focused, keeping a resting row text-only.",
      "Stack ListItem.Root instances directly against each other with no gap between rows — the row's own block padding is the only vertical rhythm, so a hover fill reads flush against its neighbors (COMPOSITION.md §6).",
    ],
    dont: [
      "Don't hand-roll this row from Stack + Thumbnail + Text per screen now that ListItem exists — COMPOSITION.md §6's prose recipe was written for when there was no dedicated component; reach for ListItem instead so title truncation, row padding and the hover-reveal behavior for Actions all come for free.",
      "Don't give ListItem.Actions its own always-visible background or border — it's a plain inline cluster of ghost controls; only ListItem.Root itself gets a hover fill.",
      "Don't put more than one line of content in ListItem.Title, and don't let it wrap — a second title line breaks the row's fixed height and its neighbors' alignment.",
    ],
  },
};
