import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Nav",
  description:
    "A side panel's page navigation — a <nav> landmark holding a vertical list of full-width, left-aligned page links. The current page's item is marked with `active` (aria-current=\"page\" + data-active) and takes a secondary Button's fill (COMPOSITION.md §11). Items are compact, left-aligned ghost rows (32px tall, 13px label, radius-lg); hover also takes the secondary fill. Each item renders an <a>, or your router's link through `render`.",
  wraps: null,
  category: "navigation",
  parts: ["Nav.Root", "Nav.Item"],
  props: {
    "Nav.Item active": "boolean — marks the current page",
    "Nav.Item icon": "ReactNode (optional) — a leading iconoir glyph, rendered at Icon's sm size",
    "Nav.Item trailing":
      "ReactNode (optional) — right-edge content: short helper text (rendered at 12px, in fg-muted) or a Badge",
  },
  dataAttributes: [
    "data-slot=nav",
    "data-slot=nav-item",
    "data-slot=nav-item-icon",
    "data-slot=nav-item-label",
    "data-slot=nav-item-trailing",
    "data-active (on the current page's Nav.Item)",
  ],
  componentTokens: [],
  examplesFile: "Nav.examples.tsx",
  thumbnailExample: "WithIcons",
  defaultSpec: { part: "Nav.Root", children: [{ part: "Nav.Item", count: 3 }] },
  usage: {
    do: [
      "Use it for moving between pages or sections of an app from a side panel — a settings screen's left column, an app's main sidebar.",
      "Set `active` on exactly one item: the page the user is on. It drives both the selected fill and aria-current=\"page\".",
      "Pass your router's link through `render` (e.g. `render={<Link to=\"/settings\" />}`) so navigation stays client-side; otherwise give each item an `href`.",
      "Give Nav.Root an `aria-label` when the page has more than one navigation landmark (e.g. \"Main\" vs. \"Settings\").",
      "Either give every item an icon or none of them, so the labels line up.",
      "Use `trailing` for a short count or helper text, or a Badge — keep it to a word or two so the label keeps its room.",
    ],
    dont: [
      "Don't use Button for nav items — buttons centre their label, don't carry a selected state, and aren't links.",
      "Don't use Nav to switch panels within one page — that's Tabs.",
      "Don't put actions (Save, Delete) in a Nav — every item should go somewhere.",
      "Don't put a button or other interactive control in `trailing` — the whole item is already a link.",
      "Don't use ToggleGroup for page navigation — it's a selection control, not a set of links.",
    ],
  },
};
